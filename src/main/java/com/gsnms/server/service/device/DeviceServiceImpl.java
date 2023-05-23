package com.gsnms.server.service.device;

import com.gsnms.server.dto.*;
import com.gsnms.server.entity.*;
import com.gsnms.server.repository.*;
import com.gsnms.server.service.common.CommonService;
import com.gsnms.server.utils.AppUtils;
import net.juniper.netconf.Device;
import net.juniper.netconf.NetconfException;
import net.juniper.netconf.XML;
import org.json.JSONArray;
import org.json.JSONObject;
import org.json.JSONTokener;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.util.*;
import java.util.function.Function;
import java.util.stream.Collectors;
import java.util.stream.StreamSupport;

import static com.gsnms.server.utils.CommonUtils.*;

@Service
public class DeviceServiceImpl implements DeviceService {

    @Autowired
    private DeviceRepository deviceRepository;

    @Autowired
    private IpDraftRepository ipDraftRepository;

    @Autowired
    private InterfacesRepository interfacesRepository;

    @Autowired
    private InterfaceEdgeRepository interfaceEdgeRepository;

    @Autowired
    private CommonService commonService;

    @Autowired
    private AlarmRepository alarmRepository;

    private static final Logger LOGGER = LoggerFactory.getLogger(DeviceServiceImpl.class);

    public void syncDevices() throws IOException {
        Iterable<IpDraftEntity> ipDrafts = ipDraftRepository.findAll();
        List<String> inputDeviceIps = new ArrayList<>();
        ipDrafts.forEach(ipDraft -> {
            try {
                inputDeviceIps.addAll(getIpAddressList(ipDraft.getIpAddress(), ipDraft.getStartIp(), ipDraft.getEndIp()));
            } catch (IOException e) {
                throw new RuntimeException(e);
            }
        });
        Iterable<DevicesEntity> existingDevices = deviceRepository.findAll();
        List<String> existingDeviceIps = StreamSupport.stream(existingDevices.spliterator(), false).collect(Collectors.toList()).stream().map(DevicesEntity::getDeviceId).collect(Collectors.toList());
        Map<String, DevicesEntity> existingDeviceMap = StreamSupport.stream(existingDevices.spliterator(), false).collect(Collectors.toList()).stream().collect(Collectors.toMap(DevicesEntity::getDeviceId, Function.identity()));
        List<DevicesEntity> newDevices = new ArrayList<>();
        Map<String, String> osVersionsMap = getOSVersions(inputDeviceIps);
        inputDeviceIps.forEach(inputDeviceIp -> {
            DevicesEntity device = new DevicesEntity();
            device.setDeviceId(inputDeviceIp);
            if (existingDeviceIps.contains(device.getDeviceId())) {
                DevicesEntity existDevice = existingDeviceMap.get(device.getDeviceId());
                device.setId(existDevice.getId());
                device.setPreviousOsVersion(existDevice.getOsVersion());
                device.setUsername(existDevice.getUsername());
                device.setPassword(existDevice.getPassword());
                device.setInterfaces(existDevice.getInterfaces());
                device.setOsVersion(existDevice.getOsVersion());
                device.setLldp(existDevice.getLldp());
                device.setInterfaceResult(existDevice.getInterfaceResult());
                device.setSystemInfo(existDevice.getSystemInfo());
                device.setStatus(osVersionsMap.get(device.getDeviceId()).equals("inActive") ? "Not Reachable" : "Reachable");
                newDevices.add(device);
            } else if (isValidOS(device.getOsVersion())) {
                newDevices.add(device);
            }
        });
        deviceRepository.saveAll(newDevices);
        LOGGER.info("Devices updated!" + newDevices);
    }

    @Override
    public ResponseEntity<BaseResponseDTO> saveDevices(DeviceDTO deviceDTO) throws IOException {
//        ipDraftRepository.save(IpDraftEntity.mapFromDeviceDTO(deviceDTO));
        Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(deviceDTO.getIpAddress());
        if (devicesEntityOptional.isEmpty()) {
            List<String> inputDeviceIps = getIpAddressList(deviceDTO.getIpAddress(), deviceDTO.getStartIp(), deviceDTO.getEndIp());
            List<String> existingDeviceIps = deviceRepository.findByDeviceIdIn(inputDeviceIps).stream().map(DevicesEntity::getDeviceId).collect(Collectors.toList());
            List<String> newDeviceIps = inputDeviceIps.stream().filter(ip -> !existingDeviceIps.contains(ip)).collect(Collectors.toList());
            List<DevicesEntity> newDevices = new ArrayList<>();
            Map<String, String> osVersionsMap = getOSVersions(newDeviceIps);
            if (newDeviceIps.size() > 0) {
                ipDraftRepository.save(IpDraftEntity.mapFromDeviceDTO(deviceDTO));
            }
            newDeviceIps.forEach(newDeviceIp -> {
                DevicesEntity device = new DevicesEntity();
                device.setDeviceId(newDeviceIp);
                device.setUsername(deviceDTO.getUsername());
                device.setPassword(deviceDTO.getPassword());
                device.setOsVersion(osVersionsMap.get(device.getDeviceId()));
                device.setStatus(osVersionsMap.get(device.getDeviceId()).equals("inActive") ? "Not Reachable" : "Reachable");
                newDevices.add(device);
            });

            newDevices.forEach(device -> {
                // Capturing alarms
                commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.DEVICE_ALARM_DESC, AppUtils.DEVICE_ALARM_TYPE, device.getDeviceId(), device.getStatus(), device.getStatus().equalsIgnoreCase("Reachable") ? "200" : "400", device.getStatus());
                if (device.getOsVersion().equalsIgnoreCase("goldstone")) {
                    NetConfRequestDTO netConfRequestDTO = createNetconfRequest(device, createChasisHardwareRequest());
                    String sysInfoStr = getConfiguration(netConfRequestDTO).toString();
                    String sysInfoStr1 = "{\n" +
                            "  \"rpc-reply\": {\n" +
                            "{\n" +
                            "  \"data\": {\n" +
                            "    \"components\": {\n" +
                            "      \"component\": {\n" +
                            "        \"name\": \"SYS\",\n" +
                            "        \"state\": {\n" +
                            "          \"type\": \"SYS\",\n" +
                            "          \"description\": \"System Information\"\n" +
                            "        },\n" +
                            "        \"sys\": {\n" +
                            "          \"state\": {\n" +
                            "            \"onie-info\": {\n" +
                            "              \"product-name\": \"7716-24SC-O-AC-F\",\n" +
                            "              \"part-number\": \"FP3ZZ7624004A\",\n" +
                            "              \"serial-number\": \"771624SC2226044\",\n" +
                            "              \"mac\": \"e0:01:a6:aa:c6:94\",\n" +
                            "              \"manufacture-date\": \"07/28/2022 08:51:41\",\n" +
                            "              \"label-revision\": \"R01D\",\n" +
                            "              \"platform-name\": \"x86_64-accton_as7716_24xc-r0\",\n" +
                            "              \"onie-version\": \"2020.11.00.06\",\n" +
                            "              \"mac-range\": 131,\n" +
                            "              \"manufacturer\": \"Accton\",\n" +
                            "              \"country-code\": \"TW\",\n" +
                            "              \"vendor\": \"Edgecore\",\n" +
                            "              \"diag-version\": \"0.0.0.23\"\n" +
                            "            }\n" +
                            "          }\n" +
                            "        }\n" +
                            "      }\n" +
                            "    }\n" +
                            "  }\n" +
                            "  }\n" +
                            "  }\n" +
                            "}";
                    JSONObject sysInfoObj = org.json.XML.toJSONObject(sysInfoStr);
                    JSONObject sysInfo = sysInfoObj.getJSONObject("rpc-reply").getJSONObject("data").getJSONObject("components").getJSONObject("component").getJSONObject("sys").getJSONObject("state").getJSONObject("onie-info");
                    device.setSystemInfo(sysInfo.toMap());
                }
            });
            deviceRepository.saveAll(newDevices);
            return ResponseEntity.ok(new BaseResponseDTO("Given device is added successfully", 200));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Given device is already exist!", 400));
    }

    private String createChasisHardwareRequest() {
        return "<rpc>\n  <get>\n   <filter type=\"subtree\">\n <components xmlns=\"http://goldstone.net/yang/platform\">\n <component>\n <name>SYS</name>\n </component>\n </components>\n </filter>\n  </get>\n </rpc>";
    }

    @Override
    public ResponseEntity<List<DeviceListResponseDTO>> fetchDevices() {
        List<DeviceListResponseDTO> deviceListResponseDTOList = new ArrayList<>();
        Iterable<DevicesEntity> devicesEntityIterable = deviceRepository.findAll();
        devicesEntityIterable.forEach(devicesEntity ->{
        if(!devicesEntity.getStatus().equals("Not Reachable")){
            deviceListResponseDTOList.add(new DeviceListResponseDTO(devicesEntity));
        }});
        return ResponseEntity.ok(deviceListResponseDTOList);
    }

    @Override
    public ResponseEntity<List<InterfaceResponseDTO>> getInterfaces() {
        Iterable<InterfacesEntity> interfaceList = interfacesRepository.findByDirection("from");
        Set<InterfaceResponseDTO> interfaceResponseDTOList = new HashSet<>();

        interfaceList.forEach(interfaceNode -> {
            DevicesEntity devicesEntity = deviceRepository.findByDeviceId(interfaceNode.getDeviceId()).get();
            if (devicesEntity.getStatus().equalsIgnoreCase("Reachable"))
                interfaceResponseDTOList.add(new InterfaceResponseDTO(interfaceNode, devicesEntity));
        });
        return ResponseEntity.ok(new ArrayList<>(interfaceResponseDTOList));
    }

    @Override
    public ResponseEntity<Object> getInterfacesByDeviceId(String deviceId) {
        InterfacePIUResponseDTO interfacePIUResponseDTO = new InterfacePIUResponseDTO();
        List<DeviceInterfaceResponseDTO> deviceInterfaceResponseDTOList = new ArrayList<>();
        Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(deviceId);

        if (devicesEntityOptional.isPresent()) {
            DevicesEntity devicesEntity = devicesEntityOptional.get();
            if(!devicesEntity.getStatus().equals("Not Reachable")) {
                deviceInterfaceResponseDTOList = (List<DeviceInterfaceResponseDTO>) devicesEntity.getInterfaces();
                interfacePIUResponseDTO.setInterfaceList(deviceInterfaceResponseDTOList);
                interfacePIUResponseDTO.setPiuList(devicesEntity.getPiuResult());
            }
        }
        return ResponseEntity.ok(interfacePIUResponseDTO);
    }

    @Override
    public ResponseEntity<BaseResponseDTO> deleteDeviceByDeviceId(DeviceListRequestDTO deviceListRequestDTO) {
        List<InterfacesEntity> interfacesEntityList = new ArrayList<>();
        List<InterfaceEdgeEntity> interfaceEdgeEntityList = new ArrayList<>();
        List<DevicesEntity> devicesEntityList = deviceRepository.findByDeviceIdIn(deviceListRequestDTO.getDeviceId());
        List<IpDraftEntity> ipDraftEntityList = ipDraftRepository.findByIpAddressIn(deviceListRequestDTO.getDeviceId());

        for (int i = 0; i < deviceListRequestDTO.getDeviceId().size(); i++) {
            interfacesEntityList = interfacesRepository.findByFromLinkNameOrToLinkName(deviceListRequestDTO.getDeviceId().get(i), deviceListRequestDTO.getDeviceId().get(i));
            interfacesRepository.deleteAll(interfacesEntityList);
        }

        for (int i = 0; i < interfacesEntityList.size(); i++) {
            interfaceEdgeEntityList = interfaceEdgeRepository.findByFromOrTo(interfacesEntityList.get(i), interfacesEntityList.get(i));
            interfaceEdgeRepository.deleteAll(interfaceEdgeEntityList);
        }

        if (!devicesEntityList.isEmpty()) {
            deviceRepository.deleteAll(devicesEntityList);
            ipDraftRepository.deleteAll(ipDraftEntityList);
        }
        return ResponseEntity.ok(new BaseResponseDTO("Given devices deleted successfully", 200));
    }

    @Override
    public ResponseEntity<List<InterfaceEdgesResponseDTO>> getInterfaceEdges() {
        List<InterfaceEdgesResponseDTO> interfaceEdgesResponseDTOList = new ArrayList<>();
        List<InterfaceEdgesResponseDTO> link2ResponseDTOList = new ArrayList<>();
        Iterable<InterfaceEdgeEntity> interfaceEdgeIterable = interfaceEdgeRepository.findByStatus("Active");
        interfaceEdgeIterable.forEach(interfaceEdge -> {
            if (!interfaceEdge.getTo().getFromLinkName().equals("eth0"))
                interfaceEdgesResponseDTOList.add(new InterfaceEdgesResponseDTO(interfaceEdge));
        });

        int k = 0;

        for (int i = 0; i < interfaceEdgesResponseDTOList.size(); i++) {
            SmoothDTO smoothDTO = new SmoothDTO(false, null, null);
            interfaceEdgesResponseDTOList.get(i).setSmooth(smoothDTO);
            interfaceEdgesResponseDTOList.get(i).setArrows("to");
            for (int j = i + 1; j < interfaceEdgesResponseDTOList.size(); j++) {
                if (interfaceEdgesResponseDTOList.get(i).getFrom().equals(interfaceEdgesResponseDTOList.get(j).getTo()) && interfaceEdgesResponseDTOList.get(i).getTo().equals(interfaceEdgesResponseDTOList.get(j).getFrom()) && interfaceEdgesResponseDTOList.get(i).getFromLinkName().equals(interfaceEdgesResponseDTOList.get(j).getToLinkName()) && interfaceEdgesResponseDTOList.get(i).getToLinkName().equals(interfaceEdgesResponseDTOList.get(j).getFromLinkName())) {
                    interfaceEdgesResponseDTOList.get(i).setArrows("from, to");
                    link2ResponseDTOList.add(interfaceEdgesResponseDTOList.get(j));
                }
                if (interfaceEdgesResponseDTOList.get(i).getFrom().equals(interfaceEdgesResponseDTOList.get(j).getFrom()) && interfaceEdgesResponseDTOList.get(i).getTo().equals(interfaceEdgesResponseDTOList.get(j).getTo())) {
                    String roundness = k == 0 ? "0.1" : "0." + (k + 1);
                    smoothDTO = new SmoothDTO(true, "curvedCW", roundness);
                    interfaceEdgesResponseDTOList.get(i).setSmooth(smoothDTO);
                    k++;
                } else {
                    smoothDTO = new SmoothDTO(false, null, null);
                    interfaceEdgesResponseDTOList.get(i).setSmooth(smoothDTO);
                    interfaceEdgesResponseDTOList.get(j).setSmooth(smoothDTO);
                }
            }
        }
        link2ResponseDTOList.forEach(response -> interfaceEdgesResponseDTOList.remove(response));

        return ResponseEntity.ok(interfaceEdgesResponseDTOList);
    }

    @Override
    public ResponseEntity<Object> getInterfaceByDeviceId(InterfaceListRequestDTO interfaceListRequestDTO) {
        DevicesEntity devicesEntity = deviceRepository.findByDeviceId(interfaceListRequestDTO.getDeviceId()).get();
        JSONObject interfaceResultObj;
        if (devicesEntity.getInterfaceResult() != null) {
            interfaceResultObj = new JSONObject(devicesEntity.getInterfaceResult());
            JSONArray interfaceArray = interfaceResultObj.getJSONObject("rpc-reply").getJSONObject("data").getJSONObject("interfaces").getJSONArray("interface");
            for (int i = 0; i < interfaceArray.length(); i++) {
                if (interfaceArray.getJSONObject(i).get("name").equals(interfaceListRequestDTO.getInterfaceName()))
                    if (devicesEntity.getOsVersion().equalsIgnoreCase("goldstone"))
                        return ResponseEntity.ok(new DeviceIfResponseDTO(interfaceArray.getJSONObject(i)));
                    else if (devicesEntity.getOsVersion().equalsIgnoreCase("ocnos"))
                        return ResponseEntity.ok(new DeviceIfResponseDTO(devicesEntity.getOsVersion(), interfaceArray.getJSONObject(i)));
            }
        }

        return ResponseEntity.ok(new BaseResponseDTO("Interfaces for given device is not found", 400));
    }

    @Override
    public ResponseEntity<Object> setInterfaceByDevice(DeviceIfRequestDTO deviceIfRequestDTO) {
        DevicesEntity devicesEntity = deviceRepository.findByDeviceId(deviceIfRequestDTO.getDeviceId()).get();

        NetConfRequestDTO netConfRequestDTO = new NetConfRequestDTO();
        NetConfRequestDTO netConfCommitRequest = new NetConfRequestDTO();
        String result = "";

        String osVersion = devicesEntity.getOsVersion();

        if (osVersion.equalsIgnoreCase("goldstone")) {
            if (deviceIfRequestDTO.getIsInterface())
                netConfRequestDTO = createNetconfRequest(devicesEntity, createConnectRequestForGoldStone(deviceIfRequestDTO));
            else
                netConfRequestDTO = createNetconfRequest(devicesEntity, createConnectRequestForGoldStoneTransponder(deviceIfRequestDTO));
        } else if (osVersion.equalsIgnoreCase("ocnos")) {
            netConfRequestDTO = createNetconfRequest(devicesEntity, createConnectRequestForOcnos(deviceIfRequestDTO));
            result = getConfiguration(netConfRequestDTO).toString();
            netConfCommitRequest = createNetconfRequest(devicesEntity, "<rpc>\n  <commit/>\n</rpc>");
        }

//        System.out.print(netConfRequestDTO.getCommandText());

        String response = getConfiguration(osVersion.equalsIgnoreCase("ocnos") ? netConfCommitRequest : netConfRequestDTO).toString();

        if (deviceIfRequestDTO.getIsInterface() && !response.contains("error") && osVersion.equalsIgnoreCase("goldstone")) {
            JSONObject interfaceResult = new JSONObject(devicesEntity.getInterfaceResult());
            JSONArray interfaceArray = interfaceResult.getJSONObject("rpc-reply").getJSONObject("data").getJSONObject("interfaces").getJSONArray("interface");
            for (int i = 0; i < interfaceArray.length(); i++) {
                if (interfaceArray.getJSONObject(i).get("name").equals(deviceIfRequestDTO.getName())) {
                    interfaceArray.getJSONObject(i).getJSONObject("state").put("admin-status", deviceIfRequestDTO.getAdminStatus() ? "up" : "down");
                    interfaceArray.getJSONObject(i).getJSONObject("ethernet").getJSONObject("state").put("mtu", deviceIfRequestDTO.getMtu());
                    interfaceArray.getJSONObject(i).getJSONObject("ethernet").getJSONObject("state").put("interface-type", deviceIfRequestDTO.getInterfaceType());
                    interfaceArray.getJSONObject(i).getJSONObject("ethernet").getJSONObject("state").put("speed", deviceIfRequestDTO.getSpeed());
                    interfaceArray.getJSONObject(i).getJSONObject("ethernet").getJSONObject("state").put("fec", deviceIfRequestDTO.getFec());
                    interfaceArray.getJSONObject(i).getJSONObject("ethernet").getJSONObject("auto-negotiate").getJSONObject("state").put("enabled", deviceIfRequestDTO.getAutoNegotiate());
                }
            }
            interfaceResult.getJSONObject("rpc-reply").getJSONObject("data").getJSONObject("interfaces").put("interface", interfaceArray);
            devicesEntity.setInterfaceResult(interfaceResult.toString());
            deviceRepository.save(devicesEntity);
        } else if (devicesEntity.getPiuResult() != null && !deviceIfRequestDTO.getIsInterface() && !response.contains("error") && osVersion.equalsIgnoreCase("goldstone")) {
            JSONArray piuResult = new JSONArray(Arrays.asList(devicesEntity.getPiuResult()));
            for (int i = 0; i < piuResult.getJSONArray(0).length(); i++) {
                if (piuResult.getJSONArray(0).getJSONObject(i).get("name").equals(deviceIfRequestDTO.getName())) {
                    piuResult.getJSONArray(0).getJSONObject(i).put("adminStatus", deviceIfRequestDTO.getAdminStatus());
                    piuResult.getJSONArray(0).getJSONObject(i).put("modulationFormat", deviceIfRequestDTO.getModulationFormat());
                    piuResult.getJSONArray(0).getJSONObject(i).put("txLaserFrequency", deviceIfRequestDTO.getTxLaserFrequency());
                    piuResult.getJSONArray(0).getJSONObject(i).put("outputPower", deviceIfRequestDTO.getOutputPower());
                }
                devicesEntity.setPiuResult(piuResult.getJSONArray(0).toList());
                deviceRepository.save(devicesEntity);
            }
        }

        Integer statusCode;

        if (response.contains("error") || response.contains("Error")) {
            commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.INTERFACE_CONFIG_FAIL_DESC, AppUtils.INTERFACE_CONFIG_FAIL_ALARM_TYPE, devicesEntity.getDeviceId() + " " + deviceIfRequestDTO.getName(), response, "400");
            statusCode = 400;
        } else {
            commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.INTERFACE_CONFIG_DESC, AppUtils.INTERFACE_CONFIG_ALARM_TYPE, devicesEntity.getDeviceId() + " " + deviceIfRequestDTO.getName(), response, "200");
            statusCode = 200;
        }
        return ResponseEntity.ok(new BaseResponseDTO(osVersion.equalsIgnoreCase("ocnos") ? result : response, statusCode));
    }

    private String createConnectRequestForGoldStoneTransponder(DeviceIfRequestDTO deviceIfRequestDTO) {
        String networkInterfaceRequest = "", nameRequest = "<name>" + deviceIfRequestDTO.getName() + "</name>";
        String configRequest = "<config>\n" + nameRequest, hostIfRequest = "";
        if (deviceIfRequestDTO.getAdminStatus() != null) {
            configRequest += "<admin-status>" + (deviceIfRequestDTO.getAdminStatus() ? "up" : "down") + "</admin-status>\n </config>";
        }
          networkInterfaceRequest += "<network-interface>\n <name>0</name>\n <config>\n <name>0</name>\n ";
//        if (!deviceIfRequestDTO.getBerPeriod().isBlank()) {
//            networkInterfaceRequest += "<ber-period>" + deviceIfRequestDTO.getBerPeriod() + "</ber-period>\n";
//        }
//        if (!deviceIfRequestDTO.getCh1Frequency().isBlank()) {
//            networkInterfaceRequest += "<ch1-freq>" + deviceIfRequestDTO.getCh1Frequency() + "</ch1-freq>\n";
//        }
//        if (!deviceIfRequestDTO.getNetifyLoopbackType().isBlank()) {
//            networkInterfaceRequest += "<loopback-type>" + deviceIfRequestDTO.getNetifyLoopbackType() + "</loopback-type>\n";
//        }
        if (!deviceIfRequestDTO.getModulationFormat().isBlank()) {
            networkInterfaceRequest += "<modulation-format>" + deviceIfRequestDTO.getModulationFormat() + "</modulation-format>\n";
        }
        if (!deviceIfRequestDTO.getOutputPower().isBlank()) {
            networkInterfaceRequest += "<output-power>" + deviceIfRequestDTO.getOutputPower() + "</output-power>\n";
        }
//        if (!deviceIfRequestDTO.getPrbsType().isBlank()) {
//            networkInterfaceRequest += "<prbs-type>" + deviceIfRequestDTO.getPrbsType() + "</prbs-type>\n";
//        }
//        if (deviceIfRequestDTO.getPulseShaping() != null) {
//            networkInterfaceRequest += "<pulse-shaping-tx>" + deviceIfRequestDTO.getPulseShaping() + "</pulse-shaping-tx>\n";
//        }
//        if (deviceIfRequestDTO.getTxDisable() != null) {
//            networkInterfaceRequest += "<tx-dis>" + deviceIfRequestDTO.getTxDisable() + "</tx-dis>\n";
//        }
        if (!deviceIfRequestDTO.getTxLaserFrequency().isBlank()) {
            networkInterfaceRequest += "<tx-laser-freq>" + deviceIfRequestDTO.getTxLaserFrequency() + "</tx-laser-freq>\n ";
        }
        networkInterfaceRequest += "</config>\n </network-interface>\n";
//        for (int i = 0; i < deviceIfRequestDTO.getHostIfRequestList().size(); i++) {
//            HostIfRequestDTO hostIfRequestDTO = deviceIfRequestDTO.getHostIfRequestList().get(i);
//            if (i == 0)
//                hostIfRequest = "<host-interface>\n <name>0</name>\n <config>\n";
//            else
//                hostIfRequest += "</config>\n </host-interface>\n <host-interface>\n <name>1</name>\n <config>\n ";
//            if (hostIfRequestDTO.getSignalRate() != null) {
//                hostIfRequest += "<signal-rate>" + hostIfRequestDTO.getSignalRate() + "</signal-rate>\n";
//            }
//            if (hostIfRequestDTO.getFecType() != null) {
//                hostIfRequest += "<fec-type>" + hostIfRequestDTO.getFecType() + "</fec-type>\n";
//            }
//            if (hostIfRequestDTO.getLoopbackType() != null) {
//                hostIfRequest += "<loopback-type>" + hostIfRequestDTO.getLoopbackType() + "</loopback-type>\n";
//            }
//            if (i == deviceIfRequestDTO.getHostIfRequestList().size() - 1)
//                hostIfRequest += "</config>\n </host-interface>\n";
//        }

        return AppUtils.EDIT_RPC_PREFIX + "<modules xmlns=\"http://goldstone.net/yang/transponder\">\n <module>\n " + nameRequest + configRequest + networkInterfaceRequest + hostIfRequest + "</module>\n  </modules>" + AppUtils.EDIT_RPC_SUFFIX;
    }

    @Override
    public ResponseEntity<Object> performNetconf(NetConfRequestDTO netConfRequestDTO) {
        return ResponseEntity.ok(getConfiguration(netConfRequestDTO).toString());
    }

    @Override
    public ResponseEntity<List<AlarmResponseDTO>> fetchAlarms() {
        List<AlarmEntity> alarmEntityList = new ArrayList<>();
        List<AlarmResponseDTO> alarmResponseDTOArrayList = new ArrayList<>();
        Iterable<AlarmEntity> alarmEntityIterable = alarmRepository.findAll();

        alarmEntityIterable.forEach(alarmEntityList::add);
        alarmEntityList.sort(Comparator.comparing(AlarmEntity::getCreatedDate).reversed());
        alarmEntityList = alarmEntityList.stream().limit(20).collect(Collectors.toList());

        alarmEntityList.forEach(alarmEntity -> alarmResponseDTOArrayList.add(new AlarmResponseDTO(alarmEntity)));
        return ResponseEntity.ok(alarmResponseDTOArrayList);
    }

    private String createConnectRequestForOcnos(DeviceIfRequestDTO deviceIfRequestDTO) {
        String nameRequest = "<name>" + deviceIfRequestDTO.getName() + "</name>\n";
        String configRequest = "<config>\n" + nameRequest, ipv4Request = "", ipv6Request = "";
        if (deviceIfRequestDTO.getAdminStatus() != null) {
            configRequest += "<admin-status>" + (deviceIfRequestDTO.getAdminStatus() ? "up" : "down") + "</admin-status>\n";
        }
        if (deviceIfRequestDTO.getDescription() != null) {
            configRequest += "<description>" + deviceIfRequestDTO.getDescription() + "</description>\n </config>\n";
        }
//        if (deviceIfRequestDTO.getMtu() != null) {
//            ethernetRequest += "<mtu>" + deviceIfRequestDTO.getMtu() + "</mtu>\n";
//        }
//        if (deviceIfRequestDTO.getFec() != null) {
//            ethernetRequest += "<fec>" + deviceIfRequestDTO.getFec() + "</fec>\n";
//        }
//        if (deviceIfRequestDTO.getSpeed() != null) {
//            ethernetRequest += "<speed>" + deviceIfRequestDTO.getSpeed() + "</speed>\n";
//        }
        if (deviceIfRequestDTO.getIpv4Address() != null) {
            ipv4Request += "<ipv4 xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-if-ip\">\n <config>\n <primary-ip-addr>\n" + deviceIfRequestDTO.getIpv4Address().get(0) + "</primary-ip-addr>\n </config>\n </ipv4>\n";
        }
        if (deviceIfRequestDTO.getIpv6Address() != null) {
            ipv6Request += "<ipv6 xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-if-ip\">\n <addresses>\n <config>\n <ipv6-address>\n" + deviceIfRequestDTO.getIpv6Address().get(0) + "</ipv6-address>\n </config>\n </addresses>\n </ipv6>\n";
        }
        return AppUtils.OCNOS_EDIT_RPC_PREFIX + "<interfaces xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-interface\">\n <interface>\n " + nameRequest + configRequest + ipv4Request + ipv6Request + "</interface>\n  </interfaces>" + AppUtils.EDIT_RPC_SUFFIX;
    }

    public StringBuilder getConfiguration(NetConfRequestDTO request) {
        StringBuilder sb = new StringBuilder();
        try {
            String command = request.getCommand();
            switch (command) {
                case "EXECMD":
                    sb.append(executeThroughNetConf(request));
                    break;
                default:
                    break;
            }
        } catch (Exception ex) {
            System.out.println("Error: " + ex.getMessage());
            sb.append("Error: " + ex.getMessage());
        }
        return sb;
    }

    private String executeThroughNetConf(NetConfRequestDTO request) {
        StringBuilder sb = new StringBuilder();
        try {
            Device device = connectDevice(request);
            device.connect();

            XML rpc_reply = device.executeRPC(request.getCommandText());

            sb.append(rpc_reply);
        } catch (Exception ex) {
            System.out.println("Error: " + ex.getMessage());
            sb.append(ex.getMessage());
        }
        return sb.toString();
    }

    private String createConnectRequestForGoldStone(DeviceIfRequestDTO deviceIfRequestDTO) {
        String nameRequest = "<name>" + deviceIfRequestDTO.getName() + "</name>\n";
        String configRequest = "<config>\n" + nameRequest, ethernetRequest = "";
        if (deviceIfRequestDTO.getAdminStatus() != null) {
            configRequest += "<admin-status>" + (deviceIfRequestDTO.getAdminStatus() ? "UP" : "DOWN") + "</admin-status>\n </config>\n <ethernet>\n <config>";
        }
        if (deviceIfRequestDTO.getMtu() != null) {
            ethernetRequest += "<mtu>" + deviceIfRequestDTO.getMtu() + "</mtu>\n";
        }
        if (deviceIfRequestDTO.getFec() != null) {
            ethernetRequest += "<fec>" + deviceIfRequestDTO.getFec() + "</fec>\n";
        }
        if (deviceIfRequestDTO.getInterfaceType() != null) {
            ethernetRequest += "<interface-type>" + deviceIfRequestDTO.getInterfaceType() + "</interface-type>\n";
        }
        if (deviceIfRequestDTO.getSpeed() != null) {
            ethernetRequest += "<speed>" + deviceIfRequestDTO.getSpeed() + "</speed>\n";
        }
        if (deviceIfRequestDTO.getAutoNegotiate() != null) {
            ethernetRequest += "</config>\n <auto-negotiate>\n <config>\n <enabled>" + deviceIfRequestDTO.getAutoNegotiate() + "</enabled>\n </config>\n </auto-negotiate>\n </ethernet>";
        }
        return AppUtils.EDIT_RPC_PREFIX + "<interfaces xmlns=\"http://goldstone.net/yang/goldstone-interfaces\">\n <interface>\n " + nameRequest + configRequest + ethernetRequest + "</interface>\n  </interfaces>" + AppUtils.EDIT_RPC_SUFFIX;
    }

    private NetConfRequestDTO createNetconfRequest(DevicesEntity device, String cmdText) {
        NetConfRequestDTO netConfRequestDTO = new NetConfRequestDTO();
        netConfRequestDTO.setHost(device.getDeviceId());
        netConfRequestDTO.setUser(device.getUsername());
        netConfRequestDTO.setPassword(device.getPassword());
        netConfRequestDTO.setCommand(AppUtils.EXECMD);
        netConfRequestDTO.setCommandText(cmdText);
        return netConfRequestDTO;
    }

    private Device connectDevice(NetConfRequestDTO request) throws NetconfException {
        return Device.builder()
                .hostName(request.getHost())
                .userName(request.getUser())
                .password(request.getPassword())
                .keyBasedAuthentication(false)
                .strictHostKeyChecking(false)
                .build();
    }
}