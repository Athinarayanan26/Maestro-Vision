package com.gsnms.server.service.device;

import com.gsnms.server.dto.*;
import com.gsnms.server.entity.*;
import com.gsnms.server.repository.*;
import com.gsnms.server.service.common.CommonService;
import com.gsnms.server.utils.AppUtils;
import com.gsnms.server.utils.CommonUtils;
import com.gsnms.server.utils.ObjectToDtoConverter;
import net.juniper.netconf.Device;
import net.juniper.netconf.NetconfException;
import net.juniper.netconf.XML;
import org.json.JSONObject;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.io.IOException;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.*;
import java.util.function.Function;
import java.util.stream.Collectors;

import static com.gsnms.server.service.PacketBroker.PacketBrokerServiceImpl.toJsonString;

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

    @Autowired
    private DeviceProcessInfoRepository deviceProcessInfoRepository;

    @Autowired
    private XconnectRepository xconnectRepository;

    @Autowired
    private PollingIntervalRepository pollingIntervalRepository;

    private static final Logger LOGGER = LoggerFactory.getLogger(DeviceServiceImpl.class);

    @Autowired
    private RestTemplate restTemplate;

    @Autowired
    private CommonUtils commonUtils;

    @Autowired
    private XConnectCoordinatesRepository xConnectCoordinatesRepository;

    @Autowired
    private PacketBrokerRepository packetBrokerCoordinatesRepository;

    @Autowired
    private RuleRepository ruleRepository;

    @Autowired
    private PortChannelRepository portChannelRepository;

    @Autowired
    private OcnosInstanceRepository ocnosInstanceRepository;

    @Autowired
    private OcnosInterfaceRepository ocnosInterfaceRepository;

    @Autowired
    private OcnosLdpInstanceRepository ocnosLdpInstanceRepository;

    @Autowired
    private OcnosLdpPeersRepository ocnosLdpPeersRepository;

    @Autowired
    private OcnosLdpInterfaceRepository ocnosLdpInterfaceRepository;

    @Autowired
    private OcnosLdpTransportAddressRepository ocnosLdpTransportAddressRepository;

    @Autowired
    private OcnosLdpL2VPNRepository ocnosLdpL2VPNRepository;

    @Autowired
    private ServiceTemplateRepository serviceTemplateRepository;

    @Autowired
    private MapRepository mapRepository;

    @Autowired
    private OcnosISISInstanceRepository ocnosISISInstanceRepository;

    @Autowired
    private OcnosISISInterfaceRepository ocnosISISInterfaceRepository;

    @Autowired
    private OcnosL3VPNBgpRepository ocnosL3VPNBgpRepository;

    @Autowired
    private DeviceLicenseRepository deviceLicenseRepository;

    @Autowired
    private AlarmEventRepository alarmEventRepository;

    @Autowired
    private OcnosLdpTargetedPeerRepository ocnosLdpTargetedPeerRepository;

    @Override
    public ResponseEntity<BaseResponseDTO> saveDevices(DeviceDTO deviceDTO) throws IOException {
        if (deviceDTO.getIpAddress() != null) {
            Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(deviceDTO.getIpAddress());
            if (!devicesEntityOptional.isEmpty())
                return ResponseEntity.ok(new BaseResponseDTO("Given device is already exist!", 400));
        }

        // Capturing device details
        commonUtils.updateDeviceDetails(deviceDTO);

        return ResponseEntity.ok(new BaseResponseDTO("Given device is added successfully", 200));
    }

    @Override
    public ResponseEntity<List<DeviceListResponseDTO>> fetchDevices() {
        List<DeviceListResponseDTO> deviceListResponseDTOList = new ArrayList<>();
        Iterable<DevicesEntity> devicesEntityIterable = deviceRepository.findAll();
        devicesEntityIterable.forEach(devicesEntity -> {
            //     if (!devicesEntity.getStatus().equals("Not Reachable")) {
            deviceListResponseDTOList.add(new DeviceListResponseDTO(devicesEntity));
            //     }
        });
        return ResponseEntity.ok(deviceListResponseDTOList);
    }

    @Override
    public ResponseEntity<List<InterfaceResponseDTO>> getInterfaces() {
//        Iterable<InterfacesEntity> interfaceList = interfacesRepository.findByDirection("from");
        Set<InterfaceResponseDTO> interfaceResponseDTOList = new HashSet<>();
        List<DevicesEntity> devicesEntityList = (List<DevicesEntity>) deviceRepository.findAll();

        devicesEntityList.forEach(devicesEntity -> {
            //    if (devicesEntity.getStatus().equalsIgnoreCase("Reachable"))
            interfaceResponseDTOList.add(new InterfaceResponseDTO(devicesEntity));
        });
        return ResponseEntity.ok(new ArrayList<>(interfaceResponseDTOList));
    }

    @Override
    public ResponseEntity<Object> getInterfacesByDeviceId(String deviceId) {
        Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(deviceId);
        if (devicesEntityOptional.isPresent()) {
            List<InterfaceResDTO> deviceInterfaceResponseDTOList = new ArrayList<>();
            InterfacePIUResponseDTO interfacePIUResponseDTO = new InterfacePIUResponseDTO();
            DevicesEntity devicesEntity = devicesEntityOptional.get();
            if (!devicesEntity.getStatus().equals("Not Reachable")) {
                if (devicesEntity.getOsVersion().equalsIgnoreCase("goldstone")) {
                    List<HashMap> interfaceMapList = (List<HashMap>) devicesEntity.getInterfaces();
                    ObjectToDtoConverter objectToDtoConverter = new ObjectToDtoConverter();
                    for (HashMap interfaceNode : interfaceMapList) {
                        InterfaceDTO dto = new InterfaceDTO();
                        dto.setName(interfaceNode.get("name").toString());
                        dto.setState(objectToDtoConverter.convertObjectToStateDTO(interfaceNode.get("state")));
                        deviceInterfaceResponseDTOList.add(new InterfaceResDTO(dto));
                    }
                    deviceInterfaceResponseDTOList.sort(Comparator.comparing(InterfaceResDTO::extractNumericValue));
                    interfacePIUResponseDTO.setInterfaceList(deviceInterfaceResponseDTOList);
                    interfacePIUResponseDTO.setPiuList(devicesEntity.getPiuResult());
                    return ResponseEntity.ok(interfacePIUResponseDTO);
                } else if (devicesEntity.getOsVersion().equalsIgnoreCase("sonic")) {
                    List<SonicPortChannelInterfaceList> sonicPortChannelInterfaceList = devicesEntity.getPortChannelInterfaceList() != null ? devicesEntity.getPortChannelInterfaceList() : new ArrayList<>();
                    List<HashMap> interfaceMapList = (List<HashMap>) devicesEntity.getInterfaces();

                    ObjectToDtoConverter objectToDtoConverter = new ObjectToDtoConverter();
                    for (HashMap interfaceNode : interfaceMapList) {
                        SonicInterfaceResponseDTO sonicInterfaceResponseDTO = objectToDtoConverter.convertObjectToSonicInterfaceResponseDTO(interfaceNode);
                        deviceInterfaceResponseDTOList.add(new InterfaceResDTO(sonicInterfaceResponseDTO, sonicPortChannelInterfaceList));
                    }
                    deviceInterfaceResponseDTOList.sort(Comparator.comparing(InterfaceResDTO::extractNumericValue));
                    interfacePIUResponseDTO.setInterfaceList(deviceInterfaceResponseDTOList);
                    interfacePIUResponseDTO.setPiuList(devicesEntity.getPiuResult());
                    interfacePIUResponseDTO.setPortChannelDTOList(sonicPortChannelInterfaceList);
                    return ResponseEntity.ok(interfacePIUResponseDTO);
                } else if (devicesEntity.getOsVersion().equalsIgnoreCase("ocnos")) {
                    List<OcnosInterfaceResDTO> ocnosInterfaceResDTOList = new ArrayList<>();
                    List<HashMap> interfaceMapList = (List<HashMap>) devicesEntity.getInterfaces();

                    ObjectToDtoConverter objectToDtoConverter = new ObjectToDtoConverter();
                    for (HashMap interfaceNode : interfaceMapList) {
                        OcnosInterfaceResDTO ocnosInterfaceResDTO = objectToDtoConverter.convertObjectToOcnosInterfaceResDTO(interfaceNode);
                        ocnosInterfaceResDTOList.add(ocnosInterfaceResDTO);
                    }
                    interfacePIUResponseDTO.setInterfaceList(ocnosInterfaceResDTOList);
                    return ResponseEntity.ok(interfacePIUResponseDTO);
                }
            }
        }
        return ResponseEntity.ok(new BaseResponseDTO("Given Device Not Found", 400));
    }

    @Override
    public ResponseEntity<BaseResponseDTO> deleteDeviceByDeviceId(DeviceListRequestDTO deviceListRequestDTO) {
        List<InterfacesEntity> interfacesEntityList = new ArrayList<>();
        List<InterfaceEdgeEntity> interfaceEdgeEntityList = new ArrayList<>();
        List<DevicesEntity> devicesEntityList = deviceRepository.findByDeviceIdIn(deviceListRequestDTO.getDeviceId());
        List<IpDraftEntity> ipDraftEntityList = ipDraftRepository.findByIpAddressIn(deviceListRequestDTO.getDeviceId());
        List<DeviceProcessEntity> deviceProcessEntityList = deviceProcessInfoRepository.findByDeviceIdIn(deviceListRequestDTO.getDeviceId());
        List<XConnectEntity> xConnectEntityList = xconnectRepository.findByDeviceIdIn(deviceListRequestDTO.getDeviceId());
        List<XConnectCoordinatesEntity> xConnectCoordinatesEntityList = xConnectCoordinatesRepository.findByDeviceIdIn(deviceListRequestDTO.getDeviceId());
        List<PacketBrokerCoordinatesEntity> packetBrokerCoordinatesEntityList = packetBrokerCoordinatesRepository.findByDeviceIdIn(deviceListRequestDTO.getDeviceId());
        List<RuleEntity> ruleEntityList = ruleRepository.findByDeviceIdIn(deviceListRequestDTO.getDeviceId());
        List<AlarmEventEntity> alarmEventEntityList = alarmEventRepository.findByDeviceIdIn(deviceListRequestDTO.getDeviceId());
        List<MapEntity> mapEntityList = mapRepository.findByDeviceIdIn(deviceListRequestDTO.getDeviceId());
        List<EventEntity> eventEntityList = alarmRepository.findByDeviceIdIn(deviceListRequestDTO.getDeviceId());
        List<PortChannelEntity> portChannelEntityList = portChannelRepository.findByDeviceIdIn(deviceListRequestDTO.getDeviceId());
        List<ServiceTemplateEntity> serviceTemplateEntityList = serviceTemplateRepository.findByDeviceIdIn(deviceListRequestDTO.getDeviceId());
        List<DeviceLicenseEntity> deviceLicenseEntityList = deviceLicenseRepository.findByDeviceIdIn(deviceListRequestDTO.getDeviceId());

        for (int i = 0; i < deviceListRequestDTO.getDeviceId().size(); i++) {
            interfacesEntityList = interfacesRepository.findByFromLinkNameOrToLinkName(deviceListRequestDTO.getDeviceId().get(i), deviceListRequestDTO.getDeviceId().get(i));
        }

        for (int i = 0; i < interfacesEntityList.size(); i++) {
            interfaceEdgeEntityList = interfaceEdgeRepository.findByFromOrTo(interfacesEntityList.get(i), interfacesEntityList.get(i));
        }

        if (!devicesEntityList.isEmpty()) {
            deviceRepository.deleteAll(devicesEntityList);
            ipDraftRepository.deleteAll(ipDraftEntityList);
            deviceProcessInfoRepository.deleteAll(deviceProcessEntityList);
            xconnectRepository.deleteAll(xConnectEntityList);
            xConnectCoordinatesRepository.deleteAll(xConnectCoordinatesEntityList);
            packetBrokerCoordinatesRepository.deleteAll(packetBrokerCoordinatesEntityList);
            ruleRepository.deleteAll(ruleEntityList);
            interfacesRepository.deleteAll(interfacesEntityList);
            interfaceEdgeRepository.deleteAll(interfaceEdgeEntityList);
            alarmEventRepository.deleteAll(alarmEventEntityList);
            mapRepository.deleteAll(mapEntityList);
            alarmRepository.deleteAll(eventEntityList);
            portChannelRepository.deleteAll(portChannelEntityList);
            deviceLicenseRepository.deleteAll(deviceLicenseEntityList);
            serviceTemplateRepository.deleteAll(serviceTemplateEntityList);
            deviceLicenseRepository.deleteAll(deviceLicenseEntityList);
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
//        if (devicesEntity.getInterfaceResult() != null) {
//            interfaceResultObj = new JSONObject(devicesEntity.getInterfaceResult());
//            JSONArray interfaceArray = interfaceResultObj.getJSONObject("rpc-reply").getJSONObject("data").getJSONObject("interfaces").getJSONArray("interface");
//            for (int i = 0; i < interfaceArray.length(); i++) {
//                if (interfaceArray.getJSONObject(i).get("name").equals(interfaceListRequestDTO.getInterfaceName()))
//                    if (devicesEntity.getOsVersion().equalsIgnoreCase("goldstone"))
//                        return ResponseEntity.ok(new DeviceIfResponseDTO(interfaceArray.getJSONObject(i)));
//                    else if (devicesEntity.getOsVersion().equalsIgnoreCase("ocnos"))
//                        return ResponseEntity.ok(new DeviceIfResponseDTO(devicesEntity.getOsVersion(), interfaceArray.getJSONObject(i)));
//            }
//        }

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
            if (deviceIfRequestDTO.getIsLdp() != null && Boolean.TRUE.equals(deviceIfRequestDTO.getIsLdp())) {
                return updateLdpInterface(devicesEntity, deviceIfRequestDTO.getName());
            }

            netConfRequestDTO = createNetconfRequest(devicesEntity, createConnectRequestForOcnos(deviceIfRequestDTO));
            result = getConfiguration(netConfRequestDTO).toString();
            netConfCommitRequest = createNetconfRequest(devicesEntity, "<rpc>\n  <commit/>\n</rpc>");
        } else if (osVersion.equalsIgnoreCase("sonic")) {
            return sonicDevicePostForObject(devicesEntity, deviceIfRequestDTO);
        }
        String response = getConfiguration(osVersion.equalsIgnoreCase("ocnos") ? netConfCommitRequest : netConfRequestDTO).toString();

        if (deviceIfRequestDTO.getIsInterface() && !response.contains("error") && osVersion.equalsIgnoreCase("goldstone")) {
            List<HashMap> interfaceMapList = (List<HashMap>) devicesEntity.getInterfaces();
            List<InterfaceDTO> interfaceDTOList = new ArrayList<>();
            ObjectToDtoConverter objectToDtoConverter = new ObjectToDtoConverter();
            for (HashMap interfaceNode : interfaceMapList) {
                InterfaceDTO dto = new InterfaceDTO();
                dto.setName(interfaceNode.get("name").toString());
                dto.setState(objectToDtoConverter.convertObjectToStateDTO(interfaceNode.get("state")));
                interfaceDTOList.add(dto);
            }
            interfaceDTOList.forEach(devicesInterface -> {
                devicesInterface.setName(deviceIfRequestDTO.getName());
                devicesInterface.getState().setAdminStatus(deviceIfRequestDTO.getAdminStatus() ? "up" : "down");
                devicesInterface.getState().getCounters().setEthernet(new EthernetDTO(deviceIfRequestDTO));
            });
            deviceRepository.save(devicesEntity);
        } else if (devicesEntity.getPiuResult() != null && !deviceIfRequestDTO.getIsInterface() && !response.contains("error") && osVersion.equalsIgnoreCase("goldstone")) {
            List<PIUResponseDTO> piuResponseDTOList = devicesEntity.getPiuResult();
            for (PIUResponseDTO piuResponseDTO : piuResponseDTOList) {
                if (piuResponseDTO.getName().equals(deviceIfRequestDTO.getName())) {
                    piuResponseDTO.setAdminStatus(deviceIfRequestDTO.getAdminStatus());
                    piuResponseDTO.setModulationFormat(deviceIfRequestDTO.getModulationFormat());
                    piuResponseDTO.setTxLaserFrequency(deviceIfRequestDTO.getTxLaserFrequency());
                    piuResponseDTO.setOutputPower(deviceIfRequestDTO.getOutputPower());
                }
            }
            devicesEntity.setPiuResult(piuResponseDTOList);
            deviceRepository.save(devicesEntity);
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

    private ResponseEntity<Object> updateLdpInterface(DevicesEntity devicesEntity, String name) {
        LdpInterfaceDTO ldpInterfaceDTO = LdpInterfaceDTO.getLdpInterfaceDTOObj(devicesEntity, name);
        return configureLdpInterface(ldpInterfaceDTO);
    }

    private ResponseEntity<Object> sonicDevicePostForObject(DevicesEntity devicesEntity, DeviceIfRequestDTO deviceIfRequestDTO) {
        Map<String, String> map = new HashMap<>();
        if (deviceIfRequestDTO.getAdminStatus() != null)
            map.put("admin_status", deviceIfRequestDTO.getAdminStatus() ? "up" : "down");
        if (deviceIfRequestDTO.getMtu() != null)
            map.put("mtu", deviceIfRequestDTO.getMtu());
        if (deviceIfRequestDTO.getSpeed() != null)
            map.put("speed", deviceIfRequestDTO.getSpeed());
        if (deviceIfRequestDTO.getMode() != null)
            map.put("mode", deviceIfRequestDTO.getMode());
        if (deviceIfRequestDTO.getDescription() != null)
            map.put("description", deviceIfRequestDTO.getDescription());

        LOGGER.info("http://" + deviceIfRequestDTO.getDeviceId() + ":9898/interfaces/" + deviceIfRequestDTO.getName());
        LOGGER.info(String.valueOf(map));
        // map.put("autoneg", deviceIfRequestDTO.getAutoNegotiate() ? "on" : "off");
        String status = "";
        status = restTemplate.postForObject("http://" + deviceIfRequestDTO.getDeviceId() + ":9898/interfaces/" + deviceIfRequestDTO.getName(), map, String.class);
        LOGGER.info("http://" + deviceIfRequestDTO.getDeviceId() + ":9898/interfaces/" + deviceIfRequestDTO.getName());
        LOGGER.info(String.valueOf(map));
        LOGGER.info("status: " + status);
        if (status != null && status.contains("errval")) {
            return ResponseEntity.ok(new BaseResponseDTO(status, 400));
        }

        List<HashMap> interfaceMapList = (List<HashMap>) devicesEntity.getInterfaces();
        for (HashMap interfaceNode : interfaceMapList) {
            if (interfaceNode.get("name").equals(deviceIfRequestDTO.getName())) {
                if (deviceIfRequestDTO.getAdminStatus() != null)
                    interfaceNode.put("adminStatus", deviceIfRequestDTO.getAdminStatus() ? "up" : "down");
                if (deviceIfRequestDTO.getMtu() != null)
                    interfaceNode.put("mtu", deviceIfRequestDTO.getMtu());
                if (deviceIfRequestDTO.getSpeed() != null)
                    interfaceNode.put("speed", deviceIfRequestDTO.getSpeed() + " Gbps");
                if (deviceIfRequestDTO.getMode() != null)
                    interfaceNode.put("mode", deviceIfRequestDTO.getMode());
            }
        }

//        List<SonicInterfaceResponseDTO> sonicInterfaceResponseDTOList = new ArrayList<>();
//        ObjectToDtoConverter objectToDtoConverter = new ObjectToDtoConverter();
//        sonicInterfaceResponseDTOList.forEach(sonicInterfaceResponseDTO -> {
//            if (sonicInterfaceResponseDTO.getName().equals(deviceIfRequestDTO.getName())) {
//                sonicInterfaceResponseDTO.setAdminStatus(deviceIfRequestDTO.getAdminStatus() ? "up" : "down");
//                sonicInterfaceResponseDTO.setMtu(deviceIfRequestDTO.getMtu());
//                sonicInterfaceResponseDTO.setSpeed(deviceIfRequestDTO.getSpeed());
//                sonicInterfaceResponseDTO.setMode(deviceIfRequestDTO.getMode());
//                sonicInterfaceResponseDTO.setDescription(deviceIfRequestDTO.getDescription());
//                //  sonicInterfaceResponseDTO.getCounters().getEthernet().setAutoNegotiate(deviceIfRequestDTO.getAutoNegotiate());
//                //  sonicInterfaceResponseDTO.setLagValue(deviceIfRequestDTO.getLagValue() != null ? deviceIfRequestDTO.getLagValue() : null);
//            }
//        });

        devicesEntity.setInterfaces(interfaceMapList);
        deviceRepository.save(devicesEntity);

        if (deviceIfRequestDTO.getLagValue() != null) {
            return portChannelGrouping(devicesEntity, devicesEntity.getPortChannelInterfaceList() != null ? devicesEntity.getPortChannelInterfaceList() : null, deviceIfRequestDTO);
        }
        return ResponseEntity.ok(new BaseResponseDTO("Device Updated Successfully", 200));
    }

    private ResponseEntity<Object> portChannelGrouping(DevicesEntity devicesEntity, List<SonicPortChannelInterfaceList> sonicPortChannelInterfaceList, DeviceIfRequestDTO deviceIfRequestDTO) {
        //  List<InterfacePortDTO> interfacePortDTOList = new ArrayList<>();
        String memberPorts = "";
        Boolean isUpdate = false;
        if (sonicPortChannelInterfaceList != null) {
            for (SonicPortChannelInterfaceList portChannelNode : sonicPortChannelInterfaceList) {
                String existingLagValue = portChannelNode.getName().replace("PortChannel", "");
                if (deviceIfRequestDTO.getLagValue() == Integer.valueOf(existingLagValue)) {
                    if (portChannelNode.getMemberPorts() != null && !portChannelNode.getMemberPorts().isEmpty()) {
                        isUpdate = true;
                        memberPorts = String.join(",", portChannelNode.getMemberPorts());
                        memberPorts = memberPorts + "," + deviceIfRequestDTO.getName();
                        portChannelNode.setMemberPorts(Arrays.asList(memberPorts.split(",")));
                        devicesEntity.setPortChannelInterfaceList(sonicPortChannelInterfaceList);
                    }
                }
            }
        }
        if (!isUpdate) {
            List<SonicPortChannelInterfaceList> sonicPortChannelInterfaceDTOList = new ArrayList<>();
            if (sonicPortChannelInterfaceList != null && !sonicPortChannelInterfaceList.isEmpty()) {
                sonicPortChannelInterfaceDTOList = sonicPortChannelInterfaceList;
            }
            memberPorts = deviceIfRequestDTO.getName();

            SonicPortChannelInterfaceList sonicPortChannelInterface = new SonicPortChannelInterfaceList();
            sonicPortChannelInterface.setName("PortChannel" + deviceIfRequestDTO.getLagValue());
            sonicPortChannelInterface.setAdminStatus(deviceIfRequestDTO.getAdminStatus() != null ? deviceIfRequestDTO.getAdminStatus() ? "up" : "down" : null);
            sonicPortChannelInterface.setMemberPorts(Arrays.asList(deviceIfRequestDTO.getName()));
            sonicPortChannelInterfaceDTOList.add(sonicPortChannelInterface);
            devicesEntity.setPortChannelInterfaceList(sonicPortChannelInterfaceDTOList);
            return setPortChannelInfo(memberPorts, deviceIfRequestDTO, devicesEntity);
        } else {
            devicesEntity.setPortChannelInterfaceList(sonicPortChannelInterfaceList);
            return setPortChannelInfo(deviceIfRequestDTO.getName(), deviceIfRequestDTO, devicesEntity);
        }
    }

    private ResponseEntity<Object> setPortChannelInfo(String memberPorts, DeviceIfRequestDTO deviceIfRequestDTO, DevicesEntity devicesEntity) {
        Map<String, String> map = new TreeMap<>();
        Optional.ofNullable(memberPorts).ifPresent(ethernetValue -> map.put("member_ports", memberPorts));
        if (Optional.ofNullable(deviceIfRequestDTO.getAdminStatus()).isPresent()) {
            map.put("admin_status", "down");
        } else {
            map.put("admin_status", "up");
        }
        String status = restTemplate.postForObject("http://" + deviceIfRequestDTO.getDeviceId() + ":9898/channelgroup/" + deviceIfRequestDTO.getLagValue(), map,
                String.class);
        if (!status.contains("errval")) {
            deviceRepository.save(devicesEntity);
            LOGGER.info("PortChannel configured successfully!");
            return ResponseEntity.ok(new BaseResponseDTO("Device Updated Successfully", 200));
        }
        return ResponseEntity.ok(new BaseResponseDTO(status, 400));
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
        List<EventEntity> eventEntityList = new ArrayList<>();
        List<AlarmResponseDTO> alarmResponseDTOArrayList = new ArrayList<>();
        Iterable<EventEntity> alarmEntityIterable = alarmRepository.findAll();

        alarmEntityIterable.forEach(eventEntityList::add);
        eventEntityList.sort(Comparator.comparing(EventEntity::getCreatedDate).reversed());
        eventEntityList = eventEntityList.stream().limit(20).collect(Collectors.toList());

        eventEntityList.forEach(eventEntity -> alarmResponseDTOArrayList.add(new AlarmResponseDTO(eventEntity)));
        return ResponseEntity.ok(alarmResponseDTOArrayList);
    }

    @Override
    public ResponseEntity<DashboardResponseDTO> getDashboardInfo() {
        List<String> reachableDevices = new ArrayList<>(), notReachableDevices = new ArrayList<>(), hardwareDistributionList = new ArrayList<>();
        Integer reachableCount = 0, notReachableCount = 0, transponderCount = 0, transceiverCount = 0;
        List<PIUResponseDTO> piuResponseDTOList, piuList = new ArrayList<>();
        Map<String, Double> cpuInfoMap = new HashMap<>(), transponderSnrMap = new HashMap<>();
        Map<String, Integer> memoryInfoMap = new HashMap<>(), pingDelayMap = new HashMap<>();
        Map<String, String> uptimeMap = new HashMap<>();

        List<DevicesEntity> devicesEntityList = (List<DevicesEntity>) deviceRepository.findAll();
        Map<String, Long> osDistributionCount = devicesEntityList.stream()
                .collect(Collectors.groupingBy(DevicesEntity::getOsVersion, Collectors.counting()));

        for (DevicesEntity devicesEntity : devicesEntityList) {
            Boolean reachable = devicesEntity.getStatus().equalsIgnoreCase("Reachable");
            if (reachable) {
                reachableCount++;
                reachableDevices.add(devicesEntity.getDeviceId());
            } else {
                notReachableCount++;
                notReachableDevices.add(devicesEntity.getDeviceId());
            }
            if (devicesEntity.getSystemInfo() != null) {
                ObjectToDtoConverter objectToDtoConverter = new ObjectToDtoConverter();
                if (devicesEntity.getOsVersion().equalsIgnoreCase("goldstone")) {
                    SystemProcessDTO systemProcessDTO = objectToDtoConverter.convertObjectToSystemProcessDTO(devicesEntity.getSystemInfo());
                    if (systemProcessDTO.getTransceiverList() != null) {
                        transceiverCount += systemProcessDTO.getTransceiverList().size();
                    }

                    if (systemProcessDTO.getSysList() != null) {
                        systemProcessDTO.getSysList().forEach(systemListDTO -> {
                            if (systemListDTO.getOnie_info() != null)
                                hardwareDistributionList.add(systemListDTO.getOnie_info().getSysVendor());
                        });
                    }
                } else if (devicesEntity.getOsVersion().equalsIgnoreCase("sonic")) {
                    PlatformDTO platformDTO = objectToDtoConverter.convertObjectToPlatformDTODTO(devicesEntity.getSystemInfo());
                    if (platformDTO.getSysVersionInfo() != null) {
                        if (platformDTO.getSysVersionInfo().getVendorName() != null)
                            hardwareDistributionList.add(platformDTO.getSysVersionInfo().getVendorName());
                    }
                    if (platformDTO.getTransceiverInfo() != null) {
                        transceiverCount += platformDTO.getTransceiverInfo().size();
                    }
                }
            }
            if (devicesEntity.getPiuResult() != null) {
                piuResponseDTOList = devicesEntity.getPiuResult();
                if (piuResponseDTOList != null) {
                    transponderCount = transponderCount + piuResponseDTOList.size();
                    piuList.addAll(piuResponseDTOList);
                }
            }

            List<DeviceProcessEntity> deviceProcessEntityList = deviceProcessInfoRepository.findByDeviceId(devicesEntity.getDeviceId());
            DeviceProcessEntity latestDeviceProcessRecord = deviceProcessEntityList.stream()
                    .max(Comparator.comparing(DeviceProcessEntity::getTimestamp))
                    .orElse(null);
            if (latestDeviceProcessRecord != null) {
                cpuInfoMap.put(devicesEntity.getDeviceId(), latestDeviceProcessRecord.getCpuInfo().getUsed() == null ? 0.0 : Double.valueOf(latestDeviceProcessRecord.getCpuInfo().getUsed()));
                uptimeMap.put(devicesEntity.getDeviceId(), latestDeviceProcessRecord.getCpuInfo().getUptime() != null ? latestDeviceProcessRecord.getCpuInfo().getUptime() : "0");
                memoryInfoMap.put(devicesEntity.getDeviceId(), latestDeviceProcessRecord.getMemoryInfo().getUsed() == null ? 0 : Integer.valueOf(latestDeviceProcessRecord.getMemoryInfo().getUsed()));
                if (latestDeviceProcessRecord.getTransponder() != null) {
                    for (TransponderResponseDTO transponderResponseDTO : latestDeviceProcessRecord.getTransponder()) {
                        transponderSnrMap.put(devicesEntity.getDeviceId() + " / " + transponderResponseDTO.getPiuName(), transponderResponseDTO.getCurrentSnr().isBlank() ? 0.0 : Double.valueOf(transponderResponseDTO.getCurrentSnr()));
                    }
                }
            }
            if (devicesEntity.getPingTime() != null)
                pingDelayMap.put(devicesEntity.getDeviceId(), devicesEntity.getPingTime().isBlank() ? 0 : Integer.valueOf(devicesEntity.getPingTime()));
        }
        DeviceStatusDTO deviceStatusDTO = new DeviceStatusDTO(reachableCount, notReachableCount, reachableDevices, notReachableDevices);
        Map<String, Long> hardwareDistributionCount = hardwareDistributionList.stream()
                .collect(Collectors.groupingBy(Function.identity(), Collectors.counting()));
        Map<Boolean, Long> transponderStatusCount = piuList.stream().collect(Collectors.groupingBy(PIUResponseDTO::getAdminStatus, Collectors.counting()));
        cpuInfoMap = sortMapDouble(cpuInfoMap);
        memoryInfoMap = sortMap(memoryInfoMap);
        pingDelayMap = sortMap(pingDelayMap);
        transponderSnrMap = transponderSnrMap.entrySet().stream()
                .sorted(Map.Entry.comparingByValue())
                .limit(5)
                .collect(Collectors.toMap(Map.Entry::getKey, Map.Entry::getValue,
                        (oldValue, newValue) -> oldValue, LinkedHashMap::new));

        uptimeMap = uptimeMap.entrySet().stream()
                .sorted(Map.Entry.comparingByValue(Comparator.reverseOrder()))
                .limit(5)
                .collect(Collectors.toMap(Map.Entry::getKey, Map.Entry::getValue,
                        (oldValue, newValue) -> oldValue, LinkedHashMap::new));

        return ResponseEntity.ok(new DashboardResponseDTO(devicesEntityList.size(), transponderCount, deviceStatusDTO, transponderStatusCount, osDistributionCount, hardwareDistributionCount, getUptimeInfo(uptimeMap), cpuInfoMap, memoryInfoMap, pingDelayMap, transponderSnrMap, transceiverCount));
    }

    private Map<String, Double> sortMapDouble(Map<String, Double> cpuInfoMap) {
        return cpuInfoMap.entrySet().stream()
                .sorted(Map.Entry.comparingByValue(Comparator.reverseOrder()))
                .limit(5)
                .collect(Collectors.toMap(Map.Entry::getKey, Map.Entry::getValue,
                        (oldValue, newValue) -> oldValue, LinkedHashMap::new));
    }

    private DashboardUptimeDTO getUptimeInfo(Map<String, String> uptimeMap) {
        Map<String, String> days = new HashMap<>(), weeks = new HashMap<>(), months = new HashMap<>(), lessThanDay = new HashMap<>();
        for (var entry : uptimeMap.entrySet()) {
            if (!entry.getValue().isBlank()) {
                Integer hours = 0;
                if (entry.getValue().contains(":"))
                    hours = Integer.valueOf(entry.getValue().split(":")[0]);
                else if (!entry.getValue().contains(":") && !entry.getValue().contains(".") && !entry.getValue().contains("-") && !entry.getValue().contains("day") && !entry.getValue().contains("min"))
                    hours = Integer.valueOf(entry.getValue());
                if (hours >= 730) {
                    months.put(entry.getKey(), entry.getValue());
                } else if (hours >= 168) {
                    weeks.put(entry.getKey(), entry.getValue());
                } else if (hours >= 24) {
                    days.put(entry.getKey(), entry.getValue());
                } else if (hours < 24) {
                    lessThanDay.put(entry.getKey(), entry.getValue());
                }
            }
        }
        return new DashboardUptimeDTO(lessThanDay, days, weeks, months);
    }

    private Map<String, Integer> sortMap(Map<String, Integer> unsortedMap) {
        return unsortedMap.entrySet().stream()
                .sorted(Map.Entry.comparingByValue(Comparator.reverseOrder()))
                .limit(5)
                .collect(Collectors.toMap(Map.Entry::getKey, Map.Entry::getValue,
                        (oldValue, newValue) -> oldValue, LinkedHashMap::new));
    }


    @Override
    public ResponseEntity<List<SystemProcessInfoResponseDTO>> getSystemProcessInfo(DeviceIfRequestDTO deviceIfRequestDTO) {
        List<SystemProcessInfoResponseDTO> systemProcessInfoResponseDTOList = new ArrayList<>();
        Iterable<DeviceProcessEntity> deviceProcessEntityIterable;
        DevicesEntity devicesEntity = deviceRepository.findByDeviceId(deviceIfRequestDTO.getDeviceId()).get();
        Instant instant = Instant.now();
        if (deviceIfRequestDTO.getFilterBy() != null) {
            deviceProcessEntityIterable = deviceProcessInfoRepository.findByDeviceIdAndTimestampBetween(deviceIfRequestDTO.getDeviceId(), instant, instant.minus(deviceIfRequestDTO.getFilterBy(), ChronoUnit.HOURS));
        } else
            deviceProcessEntityIterable = deviceProcessInfoRepository.findByDeviceId(deviceIfRequestDTO.getDeviceId());

        for (DeviceProcessEntity deviceProcessEntity : deviceProcessEntityIterable) {
            systemProcessInfoResponseDTOList.add(new SystemProcessInfoResponseDTO(devicesEntity, deviceProcessEntity));
        }
        return ResponseEntity.ok(systemProcessInfoResponseDTOList);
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

    @Override
    public ResponseEntity<Object> getSystemInfo(String deviceId) {
        DevicesEntity devicesEntity = deviceRepository.findByDeviceId(deviceId).get();
        Object thermalList = new ArrayList<>(), fanList = new ArrayList<>(), psuList = new ArrayList<>(), piuList = new ArrayList<>(), portList = new ArrayList<>();
        Object sysInfo = new Object();

        SystemProcessDTO systemProcessDTO = new SystemProcessDTO();
        ObjectToDtoConverter objectToDtoConverter = new ObjectToDtoConverter();
        Iterable<DeviceProcessEntity> deviceProcessEntityList = deviceProcessInfoRepository.findByDeviceId(devicesEntity.getDeviceId());
        DeviceProcessEntity latestDeviceProcessRecord = ((Collection<DeviceProcessEntity>) deviceProcessEntityList).stream()
                .max(Comparator.comparing(DeviceProcessEntity::getTimestamp))
                .orElse(new DeviceProcessEntity());
        if (devicesEntity.getSystemInfo() != null) {
            if (devicesEntity.getOsVersion().equalsIgnoreCase("goldstone")) {
                systemProcessDTO = objectToDtoConverter.convertObjectToSystemProcessDTO(devicesEntity.getSystemInfo());
                if (systemProcessDTO.getThermalList() != null)
                    thermalList = systemProcessDTO.getThermalList();
                if (systemProcessDTO.getFanList() != null)
                    fanList = systemProcessDTO.getFanList();
                if (systemProcessDTO.getPsuList() != null)
                    psuList = PSUResDTO.getPSUList(systemProcessDTO.getPsuList());
                if (systemProcessDTO.getPiuList() != null)
                    piuList = PIUResDTO.getPiuList(systemProcessDTO.getPiuList());
                if (systemProcessDTO.getTransceiverList() != null)
                    portList = TransceiverResponseDTO.getTransceiverList(systemProcessDTO.getTransceiverList());
                sysInfo = systemProcessDTO.getSysList() != null ? new SystemInformationDTO(systemProcessDTO.getSysList()) : null;
                systemProcessDTO.getSysList().get(0).getOnie_info().setUpTime(latestDeviceProcessRecord.getCpuInfo().getUptime());
                systemProcessDTO.getSysList().get(0).getOnie_info().setSoftwareVersion(devicesEntity.getSoftwareVersion());
            } else if (devicesEntity.getOsVersion().equalsIgnoreCase("sonic")) {
                PlatformDTO platformDTO = objectToDtoConverter.convertObjectToPlatformDTODTO(devicesEntity.getSystemInfo());
                if (platformDTO.getFanList() != null)
                    fanList = platformDTO.getFanList();
                if (platformDTO.getPsuList() != null)
                    psuList = platformDTO.getPsuList();
                if (platformDTO.getThermalList() != null)
                    thermalList = platformDTO.getThermalList();
                if (platformDTO.getTransceiverInfo() != null)
                    portList = platformDTO.getTransceiverInfo();
                sysInfo = platformDTO.getSysVersionInfo() != null ? platformDTO.getSysVersionInfo() : null;
            }
        }
        return ResponseEntity.ok(new SystemInfoResponseDTO(thermalList, fanList, sysInfo, piuList, psuList, portList));
    }

    @Override
    public ResponseEntity<OpticalMonitoringResponseDTO> getOpticalMonitoringInfo(DeviceIfRequestDTO deviceIfRequestDTO) {
        DevicesEntity devicesEntity = deviceRepository.findByDeviceId(deviceIfRequestDTO.getDeviceId()).get();

        List<PIUResponseDTO> piuResponseDTOList = devicesEntity.getPiuResult() != null ? devicesEntity.getPiuResult() : new ArrayList<>();
        List<DeviceProcessEntity> deviceProcessEntityIterable;
        List<OpticalTransponderResDTO> transponderResponseDTOList = new ArrayList<>();
        List<CustomOidResponseDTO> customOidFieldList = new ArrayList<>();

        Instant instant = Instant.now();
        if (deviceIfRequestDTO.getFilterBy() != null) {
            deviceProcessEntityIterable = (List<DeviceProcessEntity>) deviceProcessInfoRepository.findByDeviceIdAndTimestampBetween(deviceIfRequestDTO.getDeviceId(), instant, instant.minus(deviceIfRequestDTO.getFilterBy(), ChronoUnit.HOURS));
        } else
            deviceProcessEntityIterable = (List<DeviceProcessEntity>) deviceProcessInfoRepository.findByDeviceId(deviceIfRequestDTO.getDeviceId());

        for (int i = 0; i < deviceProcessEntityIterable.size(); i++) {
            if (deviceProcessEntityIterable.get(i).getTransponder() != null) {
                for (int j = 0; j < deviceProcessEntityIterable.get(i).getTransponder().size(); j++)
                    transponderResponseDTOList.add(new OpticalTransponderResDTO(deviceProcessEntityIterable.get(i), deviceProcessEntityIterable.get(i).getTransponder().get(j)));
            }

            if (deviceProcessEntityIterable.get(i).getTransponder() != null) {
                for (int j = 0; j < deviceProcessEntityIterable.get(i).getCustomOidFieldList().size(); j++)
                    customOidFieldList.add(new CustomOidResponseDTO(deviceProcessEntityIterable.get(i), deviceProcessEntityIterable.get(i).getCustomOidFieldList().get(j)));
            }
        }

        return ResponseEntity.ok(new OpticalMonitoringResponseDTO(piuResponseDTOList, transponderResponseDTOList, customOidFieldList));
    }

    @Override
    public ResponseEntity<StatisticsDTO> getInterfaceStatistics(DeviceInterfacesDTO deviceInterfaceDTO) {
        DevicesEntity devicesEntity = deviceRepository.findByDeviceId(deviceInterfaceDTO.getDeviceId()).get();
        Iterable<XConnectEntity> xConnectEntity = xconnectRepository.findByDeviceId(devicesEntity.getDeviceId());
        List<InterfaceStatisticsDTO> interfaceStatisticsDTOList = new ArrayList<>();
        Map<String, XConnectStatisticsDTO> xConnectStatisticsDTOMap = new HashMap<>();
        List<InterfaceDTO> interfaceDTOList = new ArrayList<>();
        List<HashMap> interfaceMapList = (List<HashMap>) devicesEntity.getInterfaces();
        ObjectToDtoConverter objectToDtoConverter = new ObjectToDtoConverter();
        if (devicesEntity.getOsVersion().equalsIgnoreCase("goldstone")) {
            for (HashMap interfaceNode : interfaceMapList) {
                InterfaceDTO dto = new InterfaceDTO();
                dto.setName(interfaceNode.get("name").toString());
                dto.setState(objectToDtoConverter.convertObjectToStateDTO(interfaceNode.get("state")));
                interfaceDTOList.add(dto);
            }
            interfaceDTOList.stream().forEach(deviceInterface -> {
                String name = deviceInterface.getName();
                interfaceStatisticsDTOList.add(new InterfaceStatisticsDTO(name, new CountersDTO(deviceInterface.getState().getCounters())));
            });
            xConnectEntity.forEach(xConnect -> {
                XConnectStatisticsDTO xConnectStatisticsDTO = new XConnectStatisticsDTO();
                interfaceStatisticsDTOList.forEach(interfaceStatisticsDTO -> {
                    if (xConnect.getPort1() != null && xConnect.getPort1().equals(interfaceStatisticsDTO.getInterfaceName()))
                        xConnectStatisticsDTO.setPort1(interfaceStatisticsDTO);
                    else if (xConnect.getPort2() != null && xConnect.getPort2().equals(interfaceStatisticsDTO.getInterfaceName()))
                        xConnectStatisticsDTO.setPort2(interfaceStatisticsDTO);
                    else if (xConnect.getBackup1() != null && xConnect.getBackup1().equals(interfaceStatisticsDTO.getInterfaceName()))
                        xConnectStatisticsDTO.setBackup1(interfaceStatisticsDTO);
                    else if (xConnect.getBackup2() != null && xConnect.getBackup2().equals(interfaceStatisticsDTO.getInterfaceName()))
                        xConnectStatisticsDTO.setBackup2(interfaceStatisticsDTO);
                    xConnectStatisticsDTO.setMode(xConnect.getMode());
                    xConnectStatisticsDTOMap.put(xConnect.getConnectionName(), xConnectStatisticsDTO);
                });
            });
        } else if (devicesEntity.getOsVersion().equalsIgnoreCase("sonic")) {
            for (HashMap interfaceNode : interfaceMapList) {
                String name = interfaceNode.get("name").toString();
                HashMap countersMap = (HashMap) interfaceNode.get("counters");
                CountersDTO countersDTO = countersMap.isEmpty() ? new CountersDTO() : new CountersDTO(countersMap);
                interfaceStatisticsDTOList.add(new InterfaceStatisticsDTO(name, countersDTO));
            }
        }
        interfaceStatisticsDTOList.sort(Comparator.comparing(InterfaceStatisticsDTO::extractNumericValue));
        return ResponseEntity.ok(new StatisticsDTO(interfaceStatisticsDTOList, xConnectStatisticsDTOMap));
    }

    @Override
    public ResponseEntity<BaseResponseDTO> updateDevice(DeviceDTO deviceDTO) {
        Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(deviceDTO.getId());
        if (devicesEntityOptional.isPresent()) {
            DevicesEntity devicesEntity = devicesEntityOptional.get();
            devicesEntity.setUsername(deviceDTO.getUsername());
            devicesEntity.setPassword(deviceDTO.getPassword());
            deviceRepository.save(devicesEntity);
            return ResponseEntity.ok(new BaseResponseDTO("Given device is updated successfully", 200));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Bad Request: Given device is not found", 400));
    }

    @Override
    public ResponseEntity<BaseResponseDTO> updateCustomGraphList(DeviceInterfacesDTO deviceInterfaceDTO) {
//        if (deviceInterfaceDTO.getCustomGraphList().isEmpty())
//            return ResponseEntity.ok(new BaseResponseDTO("Bad Request: Given customs fields is empty", 400));
        Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(deviceInterfaceDTO.getDeviceId());
        if (devicesEntityOptional.isPresent()) {
            DevicesEntity devicesEntity = devicesEntityOptional.get();
            if (deviceInterfaceDTO.getCustomGraphList() != null && !deviceInterfaceDTO.getCustomGraphList().isEmpty()) {
                Set<String> customGraphList = devicesEntity.getCustomGraphFieldList() != null ? devicesEntity.getCustomGraphFieldList() : new HashSet<>();
                customGraphList.addAll(deviceInterfaceDTO.getCustomGraphList());
                devicesEntity.setCustomGraphFieldList(customGraphList);
            } else if (deviceInterfaceDTO.getDeletedFieldList() != null && !deviceInterfaceDTO.getDeletedFieldList().isEmpty()) {
                devicesEntity.getCustomGraphFieldList().removeAll(deviceInterfaceDTO.getDeletedFieldList());
            }
            deviceRepository.save(devicesEntity);
            return ResponseEntity.ok(new BaseResponseDTO("Given custom graph is updated successfully", 200));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Bad Request: Given custom graph fields is empty", 400));
    }

    @Override
    public ResponseEntity<Object> getCustomGraphList(DeviceInterfacesDTO deviceInterfaceDTO) {
        Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(deviceInterfaceDTO.getDeviceId());
        if (devicesEntityOptional.isPresent()) {
            DevicesEntity devicesEntity = devicesEntityOptional.get();
            CustomGraphResDTO customGraphResDTO = new CustomGraphResDTO(devicesEntity.getDeviceId(), devicesEntity.getCustomGraphFieldList());
            return ResponseEntity.ok(customGraphResDTO);
        }
        return ResponseEntity.ok(new BaseResponseDTO("Bad Request: Given device is not found", 400));
    }

    @Override
    public ResponseEntity<BaseResponseDTO> updateCustomOidList(DeviceInterfacesDTO deviceInterfaceDTO) {
        Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(deviceInterfaceDTO.getDeviceId());
        if (devicesEntityOptional.isPresent()) {
            DevicesEntity devicesEntity = devicesEntityOptional.get();
            List<CustomOidResponseDTO> customOidResponseDTOList = devicesEntity.getCustomOidFieldList() != null ? devicesEntity.getCustomOidFieldList() : new ArrayList<>();
            CustomOidResponseDTO customOidResponseDTO = new CustomOidResponseDTO(deviceInterfaceDTO.getName(), deviceInterfaceDTO.getOid());
            customOidResponseDTOList.add(customOidResponseDTO);
            devicesEntity.setCustomOidFieldList(customOidResponseDTOList);
            deviceRepository.save(devicesEntity);
            return ResponseEntity.ok(new BaseResponseDTO("Given custom OID's is updated successfully", 200));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Bad Request: Given device is not found", 400));
    }

    @Override
    public ResponseEntity<Object> getOidList(DeviceInterfacesDTO deviceInterfaceDTO) {
        Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(deviceInterfaceDTO.getDeviceId());
        List<CustomOidResponseDTO> customOidFieldList = new ArrayList<>();
        if (devicesEntityOptional.isPresent()) {
            DevicesEntity devicesEntity = devicesEntityOptional.get();
            List<DeviceProcessEntity> deviceProcessEntityIterable = (List<DeviceProcessEntity>) deviceProcessInfoRepository.findByDeviceId(deviceInterfaceDTO.getDeviceId());
            for (int i = 0; i < deviceProcessEntityIterable.size(); i++) {
                if (deviceProcessEntityIterable.get(i).getTransponder() != null) {
                    for (int j = 0; j < deviceProcessEntityIterable.get(i).getCustomOidFieldList().size(); j++)
                        customOidFieldList.add(new CustomOidResponseDTO(deviceProcessEntityIterable.get(i), deviceProcessEntityIterable.get(i).getCustomOidFieldList().get(j)));
                }
            }
            CustomGraphResDTO customGraphResDTO = new CustomGraphResDTO(devicesEntity.getDeviceId(), devicesEntity.getCustomOidFieldList(), customOidFieldList);
            return ResponseEntity.ok(customGraphResDTO);
        }
        return ResponseEntity.ok(new BaseResponseDTO("Bad Request: Given device is not found", 400));
    }

    @Override
    public ResponseEntity<Object> deleteOidList(DeviceInterfacesDTO deviceInterfaceDTO) {
        Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(deviceInterfaceDTO.getDeviceId());
        if (devicesEntityOptional.isPresent()) {
            DevicesEntity devicesEntity = devicesEntityOptional.get();
            List<CustomOidResponseDTO> customOidResponseDTOList = devicesEntity.getCustomOidFieldList() != null ? devicesEntity.getCustomOidFieldList() : new ArrayList<>();
            customOidResponseDTOList.removeIf(e -> deviceInterfaceDTO.getOid().equals(e.getOid()));
            devicesEntity.setCustomOidFieldList(customOidResponseDTOList);
            deviceRepository.save(devicesEntity);
            return ResponseEntity.ok(new BaseResponseDTO("Given custom OID's is updated successfully", 200));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Bad Request: Given device is not found", 400));
    }

    @Override
    public ResponseEntity<Object> updateDevicePolling(DevicePollingRequestDTO devicePollingRequestDTO) {
        PollingIntervalEntity pollingIntervalEntity = new PollingIntervalEntity();
        Optional<PollingIntervalEntity> pollingIntervalEntityOpt = pollingIntervalRepository.findById(devicePollingRequestDTO.getDevicePollingId());
        if (pollingIntervalEntityOpt.isPresent()) {
            pollingIntervalEntity = pollingIntervalEntityOpt.get();
        }
        if (devicePollingRequestDTO.getDevicePollingInterval() != null)
            pollingIntervalEntity.setDevicePollingInterval(devicePollingRequestDTO.getDevicePollingInterval());
        if (devicePollingRequestDTO.getDevicePollingProcessInterval() != null)
            pollingIntervalEntity.setDeviceProcessPollingInterval(devicePollingRequestDTO.getDevicePollingProcessInterval());
        if (devicePollingRequestDTO.getSyslogId() != null) {
            pollingIntervalEntity.setSyslogId(devicePollingRequestDTO.getSyslogId());
            List<DevicesEntity> devicesEntityList = (List<DevicesEntity>) deviceRepository.findAll();

            // Update System log polling interval
            commonUtils.updateSysLogsWithDevice(devicePollingRequestDTO.getSyslogId(), devicesEntityList);
        }
        pollingIntervalRepository.save(pollingIntervalEntity);
        return ResponseEntity.ok(new BaseResponseDTO("Given polling details is updated successfully", 200));
    }

    @Override
    public ResponseEntity<Object> getDevicePolling() {
        List<PollingIntervalEntity> pollingIntervalEntityList = (List<PollingIntervalEntity>) pollingIntervalRepository.findAll();
        return ResponseEntity.ok(pollingIntervalEntityList);
    }

    @Override
    public ResponseEntity<Object> getDeviceCredentials(InterfaceListRequestDTO requestDTO) {
        Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(requestDTO.getDeviceId());
        if (devicesEntityOptional.isPresent()) {
            Optional<DeviceLicenseEntity> deviceLicenseEntityOptional = deviceLicenseRepository.findByDeviceId(requestDTO.getDeviceId());
            return ResponseEntity.ok(new DeviceInfoResponseDTO(devicesEntityOptional.get(), deviceLicenseEntityOptional));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Bad Request: Given device is not found", 400));
    }

    @Override
    public ResponseEntity<Object> configureLicense(LicenseDTO licenseDTO) {
        Optional<DevicesEntity> devicesEntity = deviceRepository.findByDeviceId(licenseDTO.getDeviceId());
        if (devicesEntity.isPresent()) {
            DevicesEntity devices = devicesEntity.get();
            if (devices.getOsVersion().equals("sonic")) {
                Map<String, String> map = new HashMap<>();
                Optional.ofNullable(licenseDTO.getLicense()).ifPresent(license -> map.put("license", license));
                String url = "http://" + licenseDTO.getDeviceId() + ":9898/license";
                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_JSON);
                HttpEntity<String> entity = new HttpEntity<>(toJsonString(map), headers);
                ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.POST, entity, String.class);
                String status = response.getBody();
                DeviceLicenseEntity deviceLicenseEntity = new DeviceLicenseEntity();
                Optional<DeviceLicenseEntity> deviceLicenseEntityOptional = deviceLicenseRepository.findByDeviceId(licenseDTO.getDeviceId());
                if (deviceLicenseEntityOptional.isPresent()) {
                    deviceLicenseEntity = deviceLicenseEntityOptional.get();
                }
                deviceLicenseEntity.setDeviceId(licenseDTO.getDeviceId());
                deviceLicenseEntity.setLicenseKey(licenseDTO.getLicense());
                if (!status.contains("errval")) {
                    deviceLicenseEntity.setIsVerified(true);
                    deviceLicenseEntity.setStatus("License key verified successfully");
                } else {
                    deviceLicenseEntity.setIsVerified(false);
                    deviceLicenseEntity.setStatus("License key not verified");
                }
                deviceLicenseRepository.save(deviceLicenseEntity);
                return ResponseEntity.ok(new BaseResponseDTO("License validation done successfully!", 200));
            }
        }
        return ResponseEntity.ok(new BaseResponseDTO("Error occurred: License validation failed", 400));
    }

    @Override
    public ResponseEntity<Object> rebootDevice(RebootDTO rebootDTO) {
        Optional<DevicesEntity> devicesEntity = deviceRepository.findByDeviceId(rebootDTO.getDeviceId());
        if (devicesEntity.isPresent()) {
            DevicesEntity devices = devicesEntity.get();
            if (devices.getOsVersion().equals("sonic")) {
                Map<String, String> map = new HashMap<>();
                Optional.ofNullable(rebootDTO.getConfigsave()).ifPresent(configsave -> map.put("configsave", "true"));
                String url = "http://" + rebootDTO.getDeviceId() + ":9898/reboot";
                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_JSON);
                HttpEntity<String> entity = new HttpEntity<>(toJsonString(map), headers);
                restTemplate.exchange(url, HttpMethod.POST, entity, String.class);
                // if (response.getStatusCode().equals(200)) {
                devices.setStatus("Not Reachable");
                deviceRepository.save(devices);
                // }
            }
        }
        return ResponseEntity.ok(new BaseResponseDTO("Reboot Successful", 200));
    }

    @Override
    public ResponseEntity<Object> registerDevice(String deviceId) {
        Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(deviceId);
        if (devicesEntityOptional.isPresent()) {
            DevicesEntity devicesEntity = devicesEntityOptional.get();
            devicesEntity.setOsVersion("registered");
            deviceRepository.save(devicesEntity);
        }
        return ResponseEntity.ok(new BaseResponseDTO("Registered Successfully", 200));
    }


    public ResponseEntity<Object> configureOspfInstance(OspfInstanceRequestDTO ospfDTO) {
        Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(ospfDTO.getDeviceId());
        if (devicesEntityOptional.isPresent()) {
            DevicesEntity devicesEntity = devicesEntityOptional.get();
            NetConfRequestDTO netConfRequestDTO = createNetconfRequest(devicesEntity, createOcnosInstanceNetconfRequest(ospfDTO));
            String result = getConfiguration(netConfRequestDTO).toString();
            int statusCode;
            if (result.contains("error") || result.contains("Error")) {
                commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.OSPF_INSTANCE_CONFIG_FAIL_DESC, AppUtils.INTERFACE_CONFIG_FAIL_ALARM_TYPE, devicesEntity.getDeviceId() + " " + ospfDTO.getOspfId(), result, "400");
                statusCode = 400;
            } else {
                NetConfRequestDTO netConfCommitRequest = createNetconfRequest(devicesEntity, "<rpc>\n  <commit/>\n</rpc>");
                getConfiguration(netConfCommitRequest);

                // Update ocnos instance entity
                updateOcnosInstanceEntity(ospfDTO);

                commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.OSPF_INSTANCE_CONFIG_DESC, AppUtils.INTERFACE_CONFIG_ALARM_TYPE, devicesEntity.getDeviceId() + " " + ospfDTO.getOspfId(), result, "200");
                statusCode = 200;
            }
            return ResponseEntity.ok(new BaseResponseDTO(result, statusCode));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Bad Request: Given device is not found", 400));
    }

    @Override
    public ResponseEntity<Object> configureIsisInstance(ISISInstanceDTO instanceDTO) {
        Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(instanceDTO.getDeviceId());
        if (devicesEntityOptional.isPresent()) {
            DevicesEntity devicesEntity = devicesEntityOptional.get();
            NetConfRequestDTO netConfRequestDTO = createNetconfRequest(devicesEntity, createOcnosIsisInstanceNetconfRequest(instanceDTO));
            String result = getConfiguration(netConfRequestDTO).toString();
            int statusCode;
            if (result.contains("error") || result.contains("Error")) {
                commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.ISIS_INSTANCE_CONFIG_FAIL_DESC, AppUtils.INTERFACE_CONFIG_FAIL_ALARM_TYPE, devicesEntity.getDeviceId() + " " + instanceDTO.getInstance(), result, "400");
                statusCode = 400;
            } else {
                NetConfRequestDTO netConfCommitRequest = createNetconfRequest(devicesEntity, "<rpc>\n  <commit/>\n</rpc>");
                getConfiguration(netConfCommitRequest);

                // Update ocnos ISIS instance entity
                updateOcnosISISInstanceEntity(instanceDTO);

                commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.ISIS_INSTANCE_CONFIG_DESC, AppUtils.INTERFACE_CONFIG_ALARM_TYPE, devicesEntity.getDeviceId() + " " + instanceDTO.getInstance(), result, "200");
                statusCode = 200;
            }
            return ResponseEntity.ok(new BaseResponseDTO(result, statusCode));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Bad Request: Given device is not found", 400));
    }

    private void updateOcnosISISInstanceEntity(ISISInstanceDTO instanceDTO) {
        Optional<OcnosISISInstanceEntity> ocnosISISInterfaceEntityOptional = ocnosISISInstanceRepository.findByDeviceIdAndInstance(instanceDTO.getDeviceId(), instanceDTO.getInstance());
        OcnosISISInstanceEntity ocnosISISInstanceEntity = OcnosISISInstanceEntity.getOcnosISISInstanceEntityObj(ocnosISISInterfaceEntityOptional, instanceDTO);
        ocnosISISInstanceRepository.save(ocnosISISInstanceEntity);
    }

    @Override
    public ResponseEntity<Object> configureOspfInterface(OspfInterfaceRequestDTO ospfDTO) {
        Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(ospfDTO.getDeviceId());
        if (devicesEntityOptional.isPresent()) {
            DevicesEntity devicesEntity = devicesEntityOptional.get();
            NetConfRequestDTO netConfRequestDTO = createNetconfRequest(devicesEntity, createOcnosOSPFInterfaceNetconfRequest(ospfDTO));
            String result = getConfiguration(netConfRequestDTO).toString();
            int statusCode;
            if (result.contains("error") || result.contains("Error")) {
                commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.OSPF_INTERFACE_CONFIG_FAIL_DESC, AppUtils.INTERFACE_CONFIG_FAIL_ALARM_TYPE, devicesEntity.getDeviceId() + " " + ospfDTO.getName(), result, "400");
                statusCode = 400;
            } else {
                NetConfRequestDTO netConfCommitRequest = createNetconfRequest(devicesEntity, "<rpc>\n  <commit/>\n</rpc>");
                getConfiguration(netConfCommitRequest);

                // Update ocnos interface entity
                updateOcnosInterfaceEntity(ospfDTO);

                commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.OSPF_INTERFACE_CONFIG_DESC, AppUtils.INTERFACE_CONFIG_ALARM_TYPE, devicesEntity.getDeviceId() + " " + ospfDTO.getName(), result, "200");
                statusCode = 200;
            }
            return ResponseEntity.ok(new BaseResponseDTO(result, statusCode));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Bad Request: Given device is not found", 400));
    }

    @Override
    public ResponseEntity<Object> getOSPFConfiguration(OspfInterfaceRequestDTO ospfDTO) {
        List<OspfInstanceRequestDTO> ospfInstanceRequestDTOList = new ArrayList<>();
        List<OspfInterfaceRequestDTO> ospfInterfaceRequestDTOList = new ArrayList<>();
        List<OcnosOspfInstanceEntity> ocnosInstanceEntityList = ocnosInstanceRepository.findByDeviceId(ospfDTO.getDeviceId());
        List<OcnosOspfInterfaceEntity> ocnosInterfaceEntityList = ocnosInterfaceRepository.findByDeviceId(ospfDTO.getDeviceId());
        ocnosInstanceEntityList.forEach(ocnosInstanceEntity -> {
            ospfInstanceRequestDTOList.add(new OspfInstanceRequestDTO(ocnosInstanceEntity));
        });

        ocnosInterfaceEntityList.forEach(ocnosInterfaceEntity -> {
            ospfInterfaceRequestDTOList.add(new OspfInterfaceRequestDTO(ocnosInterfaceEntity));
        });
        return ResponseEntity.ok(new OcnosOSPFResponseDTO(ospfInstanceRequestDTOList, ospfInterfaceRequestDTOList));
    }

    private void updateOcnosInterfaceEntity(OspfInterfaceRequestDTO ospfDTO) {
        Optional<OcnosOspfInterfaceEntity> ocnosInterfaceEntityOptional = ocnosInterfaceRepository.findByDeviceIdAndName(ospfDTO.getDeviceId(), ospfDTO.getName());
        OcnosOspfInterfaceEntity ocnosInterfaceEntity = OcnosOspfInterfaceEntity.getOcnosInstanceEntityObj(ocnosInterfaceEntityOptional, ospfDTO);
        ocnosInterfaceRepository.save(ocnosInterfaceEntity);
    }

    private String createOcnosOSPFInterfaceNetconfRequest(OspfInterfaceRequestDTO ospfDTO) {
        String nameRequest = "<name>" + ospfDTO.getName() + "</name>\n";
        String configRequest = "<config xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ospf\">\n" + nameRequest, timersRequest = "", authenticationRequest = "", messageDigestRequest = "";
        if (ospfDTO.getCost() != null) {
            configRequest += "<cost>" + ospfDTO.getCost() + "</cost>\n";
        }
        if (ospfDTO.getPriority() != null) {
            configRequest += "<priority>" + ospfDTO.getPriority() + "</priority>\n";
        }
        if (ospfDTO.getMtuIgnore() != null) {
            configRequest += "<mtu-ignore>" + ospfDTO.getMtuIgnore() + "</mtu-ignore>\n";
        }
        if (ospfDTO.getNetworkType() != null) {
            configRequest += "<network-type>" + ospfDTO.getNetworkType() + "</network-type>\n";
        }
        if (ospfDTO.getDisableAllOspf() != null) {
            configRequest += "<disable-all-ospf>" + ospfDTO.getDisableAllOspf() + "</disable-all-ospf>\n";
        }
        if (ospfDTO.getTrafficEngineeringMetric() != null) {
            configRequest += "<traffic-engineering-metric>" + ospfDTO.getTrafficEngineeringMetric() + "</traffic-engineering-metric>\n";
        }
        if (ospfDTO.getMtu() != null) {
            configRequest += "<mtu>" + ospfDTO.getMtu() + "</mtu>\n";
        }
        if (ospfDTO.getEnableFloodReduction() != null) {
            configRequest += "<enable-flood-reduction>" + ospfDTO.getEnableFloodReduction() + "</enable-flood-reduction>\n";
        }
        if (ospfDTO.getEnableDemandCircuit() != null) {
            configRequest += "<enable-demand-circuit>" + ospfDTO.getEnableDemandCircuit() + "</enable-demand-circuit>\n";
        }
        if (ospfDTO.getEnableBfd() != null) {
            configRequest += "<enable-bfd>" + ospfDTO.getEnableBfd() + "</enable-bfd>\n";
        }
        if (ospfDTO.getDisableFastReroute() != null) {
            configRequest += "<disable-fast-reroute>" + ospfDTO.getDisableFastReroute() + "</disable-fast-reroute>\n";
        }
        configRequest += "</config>\n";

        if (ospfDTO.getLdpIgpSyncEnable() != null) {
            timersRequest += "<ldp-igp-sync-enable>" + ospfDTO.getLdpIgpSyncEnable() + "</ldp-igp-sync-enable>\n";
        }
        if (ospfDTO.getHolddownTimer() != null) {
            timersRequest += "<holddown-timer>" + ospfDTO.getHolddownTimer() + "</holddown-timer>\n";
        }
        if (ospfDTO.getDeadInterval() != null) {
            timersRequest += "<dead-interval>" + ospfDTO.getDeadInterval() + "</dead-interval>\n";
        }
        if (ospfDTO.getHelloInterval() != null) {
            timersRequest += "<hello-interval>" + ospfDTO.getHelloInterval() + "</hello-interval>\n";
        }
        if (ospfDTO.getTransmitDelay() != null) {
            timersRequest += "<transmit-delay>" + ospfDTO.getTransmitDelay() + "</transmit-delay>\n";
        }
        if (ospfDTO.getRetransmissionInterval() != null) {
            timersRequest += "<retransmission-interval>" + ospfDTO.getRetransmissionInterval() + "</retransmission-interval>\n";
        }
        if (ospfDTO.getResyncTimeout() != null) {
            timersRequest += "<resync-timeout>" + ospfDTO.getResyncTimeout() + "</resync-timeout>\n";
        }

        if (!timersRequest.isEmpty()) {
            timersRequest = "<timers xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ospf\">\n<config xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ospf\">\n" + timersRequest + "</config>\n</timers>\n";
        }
        if (ospfDTO.getAuthenticationType() != null) {
            authenticationRequest += "<authentication-type>" + ospfDTO.getAuthenticationType() + "</authentication-type>\n";
        }
        if (ospfDTO.getKey() != null) {
            authenticationRequest += "<key>" + ospfDTO.getKey() + "</key>\n";
        }
        authenticationRequest += "</config>\n";

        if (ospfDTO.getMessageDigestId() != null) {
            String messageDigestIdRequest = "<message-digest-id>" + ospfDTO.getMessageDigestId() + "</message-digest-id>\n";
            String messageDigestConfigRequest = "<config xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ospf\">" + messageDigestIdRequest;
            if (ospfDTO.getMessageDigestEncryptionType() != null) {
                messageDigestConfigRequest += "<message-digest-encryption-type>" + ospfDTO.getMessageDigestEncryptionType() + "</message-digest-encryption-type>\n";
            }
            if (ospfDTO.getMessageDigestKey() != null) {
                messageDigestConfigRequest += "<message-digest-key>" + ospfDTO.getMessageDigestKey() + "</message-digest-key>\n";
            }
            messageDigestConfigRequest += "</config>\n";
            messageDigestRequest = "<message-digests xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ospf\"> <message-digest>" + messageDigestIdRequest + messageDigestConfigRequest + "</message-digest>\n</message-digests>\n";
        }
        if (!authenticationRequest.isEmpty() || !messageDigestRequest.isEmpty()) {
            authenticationRequest = "<authentication xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ospf\"> <config xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ospf\">\n" + authenticationRequest + messageDigestRequest + "</authentication>\n";
        }
        return AppUtils.OCNOS_EDIT_RPC_PREFIX + AppUtils.OSPF_INTERFACE_PROCESS_PREFIX + nameRequest + configRequest + timersRequest + authenticationRequest + AppUtils.OSPF_INTERFACE_PROCESS_SUFFIX + AppUtils.EDIT_RPC_SUFFIX;
    }

    private String createOcnosIsisInstanceNetconfRequest(ISISInstanceDTO instanceDTO) {
        String instanceRequest = "<instance>" + instanceDTO.getInstance() + "</instance>\n";
        String configRequest = "<config>\n" + instanceRequest;
        if (instanceDTO.getVrfName() != null) {
            configRequest += "<vrf-name>" + instanceDTO.getVrfName() + "</vrf-name>\n";
        }
        configRequest += "</config>\n";
        return AppUtils.OCNOS_EDIT_RPC_PREFIX + AppUtils.ISIS_INSTANCE_PREFIX + instanceRequest + configRequest + AppUtils.ISIS_INSTANCE_SUFFIX + AppUtils.EDIT_RPC_SUFFIX;
    }

    private void updateOcnosInstanceEntity(OspfInstanceRequestDTO ospfDTO) {
        Optional<OcnosOspfInstanceEntity> ocnosInstanceEntityOptional = ocnosInstanceRepository.findByDeviceIdAndOspfId(ospfDTO.getDeviceId(), ospfDTO.getOspfId());
        OcnosOspfInstanceEntity ocnosInstanceEntity = OcnosOspfInstanceEntity.getOcnosInstanceEntityObj(ocnosInstanceEntityOptional, ospfDTO);
        ocnosInstanceRepository.save(ocnosInstanceEntity);
    }

    private String createOcnosInstanceNetconfRequest(OspfInstanceRequestDTO ospfDTO) {
        String ospfIdRequest = "<ospf-id>" + ospfDTO.getOspfId() + "</ospf-id>\n";
        String configRequest = "<config xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ospf\">\n" + ospfIdRequest, capabilityRequest = "";
        if (ospfDTO.getVrfName() != null) {
            configRequest += "<vrf-name>" + ospfDTO.getVrfName() + "</vrf-name>\n";
        }
        if (ospfDTO.getRouterId() != null) {
            configRequest += "<router-id>" + ospfDTO.getRouterId() + "</router-id>\n";
        }
        if (ospfDTO.getFloodReduction() != null) {
            configRequest += "<flood-reduction>" + ospfDTO.getFloodReduction() + "</flood-reduction>\n";
        }
        if (ospfDTO.getRfc1583Compatibility() != null) {
            configRequest += "<rfc1583-compatibility>" + ospfDTO.getRfc1583Compatibility() + "</rfc1583-compatibility>\n";
        }
        if (ospfDTO.getDatabaseSummary() != null) {
            configRequest += "<database-summary>" + ospfDTO.getDatabaseSummary() + "</database-summary>\n";
        }
        if (ospfDTO.getBfdEnableAllInterfaces() != null) {
            configRequest += "<bfd-enable-all-interfaces>" + ospfDTO.getBfdEnableAllInterfaces() + "</bfd-enable-all-interfaces>\n";
        }
        if (ospfDTO.getLogAdjacencyChanges() != null) {
            configRequest += "<log-adjacency-changes>" + ospfDTO.getLogAdjacencyChanges() + "</log-adjacency-changes>\n";
        }
        if (ospfDTO.getShutdown() != null) {
            configRequest += "<shutdown>" + ospfDTO.getShutdown() + "</shutdown>\n";
        }
        if (ospfDTO.getAreaBorderType() != null) {
            configRequest += "<area-border-type>" + ospfDTO.getAreaBorderType() + "</area-border-type>\n";
        }
        if (ospfDTO.getReferenceBandwidth() != null) {
            configRequest += "<reference-bandwidth>" + ospfDTO.getReferenceBandwidth() + "</reference-bandwidth>\n";
        }
        if (ospfDTO.getMaxDatabaseDescriptors() != null) {
            configRequest += "<max-database-descriptors>" + ospfDTO.getMaxDatabaseDescriptors() + "</max-database-descriptors>\n";
        }
        if (ospfDTO.getP2pRfcIncompatible() != null) {
            configRequest += "<p2p-rfc-incompatible>" + ospfDTO.getP2pRfcIncompatible() + "</p2p-rfc-incompatible>\n";
        }
        if (ospfDTO.getContextName() != null) {
            configRequest += "<context-name>" + ospfDTO.getContextName() + "</context-name>\n";
        }
        configRequest += "</config>\n";
        if (ospfDTO.getDisableCspf() != null) {
            capabilityRequest += "<disable-cspf>" + ospfDTO.getDisableCspf() + "</disable-cspf>\n";
        }
        if (ospfDTO.getEnableVrfLite() != null) {
            capabilityRequest += "<enable-vrf-lite>" + ospfDTO.getEnableVrfLite() + "</enable-vrf-lite>\n";
        }
        if (ospfDTO.getDisableOpaqueLsa() != null) {
            capabilityRequest += "<disable-opaque-lsa>" + ospfDTO.getDisableOpaqueLsa() + "</disable-opaque-lsa>\n";
        }
        if (ospfDTO.getDisableTrafficEngineering() != null) {
            capabilityRequest += "<disable-traffic-engineering>" + ospfDTO.getMaxDatabaseDescriptors() + "</disable-traffic-engineering>\n";
        }
        if (ospfDTO.getDisableGracefulRestart() != null) {
            capabilityRequest += "<disable-graceful-restart>" + ospfDTO.getP2pRfcIncompatible() + "</disable-graceful-restart>\n";
        }
        if (ospfDTO.getLinkLocalSignaling() != null) {
            capabilityRequest += "<link-local-signaling>" + ospfDTO.getContextName() + "</link-local-signaling>\n";
        }
        if (!capabilityRequest.isEmpty()) {
            capabilityRequest = "<capability xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ospf\">\n <config xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ospf\">\n" + capabilityRequest + "</config>\n </capability>\n";
        }
        return AppUtils.OCNOS_EDIT_RPC_PREFIX + AppUtils.OSPF_PROCESS_PREFIX + ospfIdRequest + configRequest + capabilityRequest + AppUtils.OSPF_PROCESS_SUFFIX + AppUtils.EDIT_RPC_SUFFIX;
    }

    @Override
    public ResponseEntity<Object> configureLdpInstance(LdpInstanceDTO ldpInstanceDTO) {
        Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(ldpInstanceDTO.getDeviceId());
        if (devicesEntityOptional.isPresent()) {
            DevicesEntity devicesEntity = devicesEntityOptional.get();
            NetConfRequestDTO netConfRequestDTO = createNetconfRequest(devicesEntity, createOcnosLdpInstanceNetconfRequest(ldpInstanceDTO, false));
            String result = getConfiguration(netConfRequestDTO).toString();

            int statusCode;
            if (result.contains("error") || result.contains("Error")) {
                commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.LDP_INSTANCE_CONFIG_FAIL_DESC, AppUtils.INTERFACE_CONFIG_FAIL_ALARM_TYPE, devicesEntity.getDeviceId() + " " + ldpInstanceDTO.getLdpInstance(), result, "400");
                statusCode = 400;
            } else {
                NetConfRequestDTO netConfCommitRequest = createNetconfRequest(devicesEntity, "<rpc>\n  <commit/>\n</rpc>");
                result = getConfiguration(netConfCommitRequest).toString();

                if (result.contains("error") || result.contains("Error")) {
                    statusCode = 400;
                    return ResponseEntity.ok(new BaseResponseDTO(result, statusCode));
                }
                // Update ocnos interface entity
                updateOcnosLdpInstanceEntity(ldpInstanceDTO);

                // Update Service template for L2VPN flow
                configureL2vpnServiceTemplate(devicesEntity.getDeviceId());
                commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.LDP_INSTANCE_CONFIG_DESC, AppUtils.INTERFACE_CONFIG_ALARM_TYPE, devicesEntity.getDeviceId() + " " + ldpInstanceDTO.getLdpInstance(), result, "200");
                statusCode = 200;
            }
            return ResponseEntity.ok(new BaseResponseDTO(result, statusCode));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Bad Request: Given device is not found", 400));
    }

    private void configureL2vpnServiceTemplate(String deviceId) {
        List<ServiceTemplateEntity> serviceTemplateEntityList = serviceTemplateRepository.findByDeviceId(deviceId);
        if (serviceTemplateEntityList.isEmpty()) {
            List<OcnosL2VPNServiceTemplateDTO> ocnosL2VPNServiceTemplateDTOList = new ArrayList<>();
            ocnosL2VPNServiceTemplateDTOList.add(new OcnosL2VPNServiceTemplateDTO(true, deviceId, "Match-All"));
            ocnosL2VPNServiceTemplateDTOList.add(new OcnosL2VPNServiceTemplateDTO(false, deviceId, "Match-Untagged"));

            ocnosL2VPNServiceTemplateDTOList.forEach(ocnosL2VPNServiceTemplateDTO -> configureL2vpnServiceTemplate(ocnosL2VPNServiceTemplateDTO));
        }
    }

    private void updateOcnosLdpInstanceEntity(LdpInstanceDTO ldpInstanceDTO) {
        Optional<OcnosLdpInstanceEntity> ocnosLdpInstanceEntityOptional = ocnosLdpInstanceRepository.findByDeviceId(ldpInstanceDTO.getDeviceId());
        OcnosLdpInstanceEntity ocnosLdpInstanceEntity = OcnosLdpInstanceEntity.getOcnosLdpInstanceEntityObj(ocnosLdpInstanceEntityOptional, ldpInstanceDTO);
        ocnosLdpInstanceRepository.save(ocnosLdpInstanceEntity);
    }

    private String createOcnosLdpInstanceNetconfRequest(LdpInstanceDTO ldpInstanceDTO, boolean isDelete) {
        if (isDelete) {
            return AppUtils.OCNOS_EDIT_RPC_PREFIX + AppUtils.LDP_GLOBAL_PREFIX + "<config xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ldp\"> <ldp-instance operation=\"delete\">" + ldpInstanceDTO.getLdpInstance() + "</ldp-instance>\n </config>" + AppUtils.LDP_PROCESS_SUFFIX + AppUtils.EDIT_RPC_SUFFIX;
        }
        String configRequest = "", labelManagementRequest = "", timersRequest = "", labelRequestPolicy = "", loopDetectionPolicy = "";
        if (ldpInstanceDTO.getLdpInstance() != null) {
            configRequest += "<ldp-instance>" + ldpInstanceDTO.getLdpInstance() + "</ldp-instance>\n";
        }
        if (ldpInstanceDTO.getRouterIdentifier() != null) {
            configRequest += "<router-identifier>" + ldpInstanceDTO.getRouterIdentifier() + "</router-identifier>\n";
        }
        if (ldpInstanceDTO.getPseudowireStatusTlv() != null) {
            configRequest += "<pseudowire-status-tlv>" + ldpInstanceDTO.getPseudowireStatusTlv() + "</pseudowire-status-tlv>\n";
        }
        if (ldpInstanceDTO.getEntropyLabelCapabilityEnable() != null) {
            configRequest += "<entropy-label-capability-enable>" + ldpInstanceDTO.getEntropyLabelCapabilityEnable() + "</entropy-label-capability-enable>\n";
        }
        if (ldpInstanceDTO.getMulticastHelloDisable() != null) {
            configRequest += "<multicast-hello-disable>" + ldpInstanceDTO.getMulticastHelloDisable() + "</multicast-hello-disable>\n";
        }
        if (ldpInstanceDTO.getAdvertiseLabelForDefaultRoute() != null) {
            configRequest += "<advertise-label-for-default-route>" + ldpInstanceDTO.getAdvertiseLabelForDefaultRoute() + "</advertise-label-for-default-route>\n";
        }
        if (ldpInstanceDTO.getImportBgpRoutes() != null) {
            configRequest += "<import-bgp-routes>" + ldpInstanceDTO.getImportBgpRoutes() + "</import-bgp-routes>\n";
        }
        if (ldpInstanceDTO.getLdpOptimization() != null) {
            configRequest += "<ldp-optimization>" + ldpInstanceDTO.getLdpOptimization() + "</ldp-optimization>\n";
        }
        if (ldpInstanceDTO.getExplicitNull() != null) {
            configRequest += "<explicit-null>" + ldpInstanceDTO.getExplicitNull() + "</explicit-null>\n";
        }
        if (ldpInstanceDTO.getGlobalMerge() != null) {
            configRequest += "<global-merge>" + ldpInstanceDTO.getGlobalMerge() + "</global-merge>\n";
        }
        if (ldpInstanceDTO.getPropagateRelease() != null) {
            configRequest += "<propagate-release>" + ldpInstanceDTO.getPropagateRelease() + "</propagate-release>\n";
        }
        if (ldpInstanceDTO.getAutoTargetedSession() != null) {
            configRequest += "<auto-targeted-session>" + ldpInstanceDTO.getAutoTargetedSession() + "</auto-targeted-session>\n";
        }
        if (ldpInstanceDTO.getFastReroute() != null) {
            configRequest += "<fast-reroute>" + ldpInstanceDTO.getFastReroute() + "</fast-reroute>\n";
        }
        if (!configRequest.isEmpty()) {
            configRequest = "<config xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ldp\">\n" + configRequest + "</config>\n";
        }
        if (ldpInstanceDTO.getControlMode() != null) {
            labelManagementRequest += "<control-mode>" + ldpInstanceDTO.getControlMode() + "</control-mode>\n";
        }
        if (ldpInstanceDTO.getRetentionMode() != null) {
            labelManagementRequest += "<retention-mode>" + ldpInstanceDTO.getRetentionMode() + "</retention-mode>\n";
        }
        if (ldpInstanceDTO.getAdvertisementMode() != null) {
            labelManagementRequest += "<advertisement-mode>" + ldpInstanceDTO.getAdvertisementMode() + "</advertisement-mode>\n";
        }

        if (!labelManagementRequest.isEmpty()) {
            labelManagementRequest = "<label-management xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ldp\">\n <config xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ldp\">\n" + labelManagementRequest + "</config>\n </label-management>\n";
        }

        if (ldpInstanceDTO.getKeepaliveTimeout() != null) {
            timersRequest += "<keepalive-timeout>" + ldpInstanceDTO.getKeepaliveTimeout() + "</keepalive-timeout>\n";
        }
        if (ldpInstanceDTO.getKeepaliveInterval() != null) {
            timersRequest += "<keepalive-interval>" + ldpInstanceDTO.getKeepaliveInterval() + "</keepalive-interval>\n";
        }
        if (ldpInstanceDTO.getHelloInterval() != null) {
            timersRequest += "<hello-interval>" + ldpInstanceDTO.getHelloInterval() + "</hello-interval>\n";
        }
        if (ldpInstanceDTO.getHelloHoldtime() != null) {
            timersRequest += "<hello-holdtime>" + ldpInstanceDTO.getHelloHoldtime() + "</hello-holdtime>\n";
        }
        if (!timersRequest.isEmpty()) {
            timersRequest = "<timers xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ldp\">\n <config xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ldp\">\n" + timersRequest + "</config>\n </timers>\n";
        }

        if (ldpInstanceDTO.getRequestRetryTimeout() != null) {
            labelRequestPolicy += "<request-retry-timeout>" + ldpInstanceDTO.getRequestRetryTimeout() + "</request-retry-timeout>\n";
        }
        if (ldpInstanceDTO.getRequestRetry() != null && ldpInstanceDTO.getRequestRetry()) {
            labelRequestPolicy += "<request-retry>" + ldpInstanceDTO.getRequestRetry() + "</request-retry>\n";
        }
        if (ldpInstanceDTO.getLabelRequestPolicyIpv4() != null) {
            labelRequestPolicy += "<label-request-policy-ipv4>" + ldpInstanceDTO.getLabelRequestPolicyIpv4() + "</label-request-policy-ipv4>\n";
        }
        if (ldpInstanceDTO.getLabelRequestPolicyIpv6() != null) {
            labelRequestPolicy += "<label-request-policy-ipv6>" + ldpInstanceDTO.getLabelRequestPolicyIpv6() + "</label-request-policy-ipv6>\n";
        }
        if (!labelRequestPolicy.isEmpty()) {
            labelRequestPolicy = "<label-request-policy xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ldp\">\n <config xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ldp\">\n" + labelRequestPolicy + "</config>\n </label-request-policy>\n";
        }

        if (ldpInstanceDTO.getLoopDetectionEnable() != null && ldpInstanceDTO.getLoopDetectionEnable()) {
            loopDetectionPolicy += "<loop-detection-enable></loop-detection-enable>\n";
        }
        if (ldpInstanceDTO.getPathVectorLimit() != null) {
            loopDetectionPolicy += "<path-vector-limit>" + ldpInstanceDTO.getPathVectorLimit() + "</path-vector-limit>\n";
        }
        if (ldpInstanceDTO.getHopCountLimit() != null) {
            loopDetectionPolicy += "<hop-count-limit>" + ldpInstanceDTO.getHopCountLimit() + "</hop-count-limit>\n";
        }

        if (!loopDetectionPolicy.isEmpty()) {
            loopDetectionPolicy = "<loop-detection-policy xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ldp\">\n <config xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ldp\">\n" + loopDetectionPolicy + "</config>\n </loop-detection-policy>\n";
        }
        return AppUtils.OCNOS_EDIT_RPC_PREFIX + AppUtils.LDP_GLOBAL_PREFIX + configRequest + labelManagementRequest + timersRequest + labelRequestPolicy + loopDetectionPolicy + AppUtils.LDP_PROCESS_SUFFIX + AppUtils.EDIT_RPC_SUFFIX;
    }

    @Override
    public ResponseEntity<Object> configureLdpPeers(LdpPeersDTO ldpPeersDTO) {
        Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(ldpPeersDTO.getDeviceId());
        if (devicesEntityOptional.isPresent()) {
            DevicesEntity devicesEntity = devicesEntityOptional.get();
            NetConfRequestDTO netConfRequestDTO = createNetconfRequest(devicesEntity, createOcnosLdpPeersNetconfRequest(ldpPeersDTO));
            String result = getConfiguration(netConfRequestDTO).toString();
            int statusCode;
            if (result.contains("error") || result.contains("Error")) {
                commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.LDP_PEER_CONFIG_FAIL_DESC, AppUtils.INTERFACE_CONFIG_FAIL_ALARM_TYPE, devicesEntity.getDeviceId(), result, "400");
                statusCode = 400;
            } else {
                NetConfRequestDTO netConfCommitRequest = createNetconfRequest(devicesEntity, "<rpc>\n  <commit/>\n</rpc>");
                getConfiguration(netConfCommitRequest);

                // Update ocnos interface entity
                updateOcnosLdpPeersEntity(ldpPeersDTO);

                commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.LDP_PEER_CONFIG_DESC, AppUtils.INTERFACE_CONFIG_ALARM_TYPE, devicesEntity.getDeviceId(), result, "200");
                statusCode = 200;
            }
            return ResponseEntity.ok(new BaseResponseDTO(result, statusCode));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Bad Request: Given device is not found", 400));
    }

    private void updateOcnosLdpPeersEntity(LdpPeersDTO ldpPeersDTO) {
        List<OcnosLdpPeersEntity> ocnosLdpPeersEntityList = new ArrayList<>();
        ldpPeersDTO.getPeerList().forEach(peer -> {
            Optional<OcnosLdpPeersEntity> ocnosLdpPeersEntityOptional = ocnosLdpPeersRepository.findByDeviceIdAndPeerAddress(ldpPeersDTO.getDeviceId(), peer.getPeerAddress());
            OcnosLdpPeersEntity ocnosLdpPeersEntity = OcnosLdpPeersEntity.getOcnosLdpPeersEntityObj(ldpPeersDTO.getDeviceId(), ocnosLdpPeersEntityOptional, peer);
            ocnosLdpPeersEntityList.add(ocnosLdpPeersEntity);
        });
        ocnosLdpPeersRepository.saveAll(ocnosLdpPeersEntityList);
    }

    private String createOcnosLdpPeersNetconfRequest(LdpPeersDTO ldpPeersDTO) {
        String peerRequest = "";
        for (LdpPeerRequestDTO peer : ldpPeersDTO.getPeerList()) {
            peerRequest += "<peer>";
            if (peer.getPeerAddress() != null) {
                peerRequest += "<peer-address>" + peer.getPeerAddress() + "</peer-address>\n";
            }
            if (peer.getAdjacencyPrefix() != null) {
                String adPrefix = "<adjacency-prefix>" + peer.getAdjacencyPrefix() + "</adjacency-prefix>\n";
                peerRequest += "<adjacency-list>" + adPrefix + "<config>\n" + adPrefix;
                if (peer.getIsTargetedPeer() != null) {
                    peerRequest += "<is-targeted-peer>" + peer.getIsTargetedPeer() + "</is-targeted-peer>\n";
                }
                if (peer.getName() != null) {
                    peerRequest += "<name>" + peer.getName() + "</name>\n";
                }
                peerRequest += "</config>\n</adjacency-list>\n</peer>\n";
            }
        }

        if (!peerRequest.isEmpty()) {
            peerRequest = "<peers xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ldp\">\n " + peerRequest + "</peers>\n";
        }
        return AppUtils.OCNOS_EDIT_RPC_PREFIX + "<ldp xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ldp\">\n" + peerRequest + "</ldp>" + AppUtils.EDIT_RPC_SUFFIX;
    }

    @Override
    public ResponseEntity<Object> configureLdpInterface(LdpInterfaceDTO ldpInterfaceDTO) {
        Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(ldpInterfaceDTO.getDeviceId());
        if (devicesEntityOptional.isPresent()) {
            DevicesEntity devicesEntity = devicesEntityOptional.get();

            Optional<OcnosLdpInstanceEntity> ocnosLdpInstanceEntityOptional = ocnosLdpInstanceRepository.findByDeviceId(ldpInterfaceDTO.getDeviceId());
            if (ocnosLdpInstanceEntityOptional.isEmpty()) {
                configureNewLdpInstance(devicesEntity, new LdpInstanceDTO(ldpInterfaceDTO.getDeviceId(), "ldp"));
            }

            NetConfRequestDTO netConfRequestDTO = createNetconfRequest(devicesEntity, createOcnosLdpInterfaceNetconfRequest(ldpInterfaceDTO, false));
            String result = getConfiguration(netConfRequestDTO).toString();

            int statusCode;
            if (result.contains("error") || result.contains("Error")) {
                commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.LDP_PEER_CONFIG_FAIL_DESC, AppUtils.INTERFACE_CONFIG_FAIL_ALARM_TYPE, devicesEntity.getDeviceId(), result, "400");
                statusCode = 400;
            } else {
                NetConfRequestDTO netConfCommitRequest = createNetconfRequest(devicesEntity, "<rpc>\n  <commit/>\n</rpc>");
                result = getConfiguration(netConfCommitRequest).toString();

                if (result.contains("error") || result.contains("Error")) {
                    statusCode = 400;
                    return ResponseEntity.ok(new BaseResponseDTO(result, statusCode));
                }
                // Update ocnos interface entity
                updateOcnosLdpInterfaceEntity(ldpInterfaceDTO);

                commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.LDP_PEER_CONFIG_DESC, AppUtils.INTERFACE_CONFIG_ALARM_TYPE, devicesEntity.getDeviceId(), result, "200");
                statusCode = 200;
            }
            return ResponseEntity.ok(new BaseResponseDTO(result, statusCode));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Bad Request: Given device is not found", 400));
    }

    private void configureNewLdpInstance(DevicesEntity devicesEntity, LdpInstanceDTO ldpInstanceDTO) {
        NetConfRequestDTO netConfRequestDTO = createNetconfRequest(devicesEntity, createOcnosLdpInstanceNetconfRequest(ldpInstanceDTO, false));
        getConfiguration(netConfRequestDTO);

        NetConfRequestDTO netConfCommitRequest = createNetconfRequest(devicesEntity, "<rpc>\n  <commit/>\n</rpc>");
        getConfiguration(netConfCommitRequest);

        // Update ocnos interface entity
        updateOcnosLdpInstanceEntity(ldpInstanceDTO);
    }

    @Override
    public ResponseEntity<Object> configureLdpTransportAddress(OcnosLdpTransportAddressDTO transportAddressDTO) {
        Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(transportAddressDTO.getDeviceId());
        if (devicesEntityOptional.isPresent()) {
            DevicesEntity devicesEntity = devicesEntityOptional.get();
            NetConfRequestDTO netConfRequestDTO = createNetconfRequest(devicesEntity, createOcnosLdpTransportAddressNetconfRequest(transportAddressDTO));
            String result = getConfiguration(netConfRequestDTO).toString();
            int statusCode;
            if (result.contains("error") || result.contains("Error")) {
                commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.LDP_PEER_CONFIG_FAIL_DESC, AppUtils.INTERFACE_CONFIG_FAIL_ALARM_TYPE, devicesEntity.getDeviceId(), result, "400");
                statusCode = 400;
            } else {
                NetConfRequestDTO netConfCommitRequest = createNetconfRequest(devicesEntity, "<rpc>\n  <commit/>\n</rpc>");
                getConfiguration(netConfCommitRequest);

                // Update ocnos interface entity
                updateOcnosLdpTransportEntity(transportAddressDTO);

                commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.LDP_PEER_CONFIG_DESC, AppUtils.INTERFACE_CONFIG_ALARM_TYPE, devicesEntity.getDeviceId(), result, "200");
                statusCode = 200;
            }
            return ResponseEntity.ok(new BaseResponseDTO(result, statusCode));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Bad Request: Given device is not found", 400));
    }

    @Override
    public ResponseEntity<Object> configureLdpL2VPN(OcnosL2VPNDTO ldpL2VPNDTO) {
        Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(ldpL2VPNDTO.getDeviceId());
        if (devicesEntityOptional.isPresent()) {
            DevicesEntity devicesEntity = devicesEntityOptional.get();
            NetConfRequestDTO netConfRequestDTO = createNetconfRequest(devicesEntity, createOcnosLdpL2VPNNetconfRequest(ldpL2VPNDTO));
            LOGGER.info(netConfRequestDTO.getCommandText());
            String result = getConfiguration(netConfRequestDTO).toString();
            LOGGER.info(result);
            int statusCode;
            if (result.contains("error") || result.contains("Error")) {
                commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.LDP_PEER_CONFIG_FAIL_DESC, AppUtils.INTERFACE_CONFIG_FAIL_ALARM_TYPE, devicesEntity.getDeviceId(), result, "400");
                statusCode = 400;
            } else {
                NetConfRequestDTO netConfCommitRequest = createNetconfRequest(devicesEntity, "<rpc>\n  <commit/>\n</rpc>");
                result = getConfiguration(netConfCommitRequest).toString();
                LOGGER.info(result);

                if (result.contains("error") || result.contains("Error")) {
                    statusCode = 400;
                    return ResponseEntity.ok(new BaseResponseDTO(result, statusCode));
                }

                // Update ocnos interface entity
                updateOcnosLdpL2VPNEntity(ldpL2VPNDTO);

                commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.LDP_PEER_CONFIG_DESC, AppUtils.INTERFACE_CONFIG_ALARM_TYPE, devicesEntity.getDeviceId(), result, "200");
                statusCode = 200;
            }
            return ResponseEntity.ok(new BaseResponseDTO(result, statusCode));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Bad Request: Given device is not found", 400));
    }

    @Override
    public ResponseEntity<Object> getLdpL2VPNList(OcnosL2VPNDTO ldpL2VPNDTO) {
        List<OcnosL2VPNEntity> ocnosLdpL2VPNEntityList = ocnosLdpL2VPNRepository.findByDeviceId(ldpL2VPNDTO.getDeviceId());
        return ResponseEntity.ok(ocnosLdpL2VPNEntityList);
    }

    private void updateOcnosLdpL2VPNEntity(OcnosL2VPNDTO ldpL2VPNDTO) {
        Optional<OcnosL2VPNEntity> ocnosLdpL2VPNEntityOptional = ocnosLdpL2VPNRepository.findByDeviceIdAndVpnId(ldpL2VPNDTO.getDeviceId(), ldpL2VPNDTO.getVplsIdentifier());
        OcnosL2VPNEntity ocnosLdpL2VPNEntity = OcnosL2VPNEntity.getOcnosLdpL2VPNEntityObj(ocnosLdpL2VPNEntityOptional, ldpL2VPNDTO);
        ocnosLdpL2VPNRepository.save(ocnosLdpL2VPNEntity);
    }

    private String createOcnosLdpL2VPNNetconfRequest(OcnosL2VPNDTO ldpL2VPNDTO) {
        String instanceName = "<instance-name>" + ldpL2VPNDTO.getInstanceName() + "</instance-name>\n", instanceType = "";
        String configRequest = "<config xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-network-instance\">\n" + instanceName;
        if (ldpL2VPNDTO.getInstanceType() != null) {
            instanceType = "<instance-type>" + ldpL2VPNDTO.getInstanceType() + "</instance-type>\n";
            configRequest += instanceType;
        }
        configRequest += "</config>\n";
        if (ldpL2VPNDTO.getInstanceType().equalsIgnoreCase("vpls")) {
            if (ldpL2VPNDTO.getIsDelete() != null && ldpL2VPNDTO.getIsDelete()) {
                return AppUtils.OCNOS_EDIT_RPC_PREFIX + AppUtils.NETWORK_INSTANCES_PREFIX + "<instance-name operation=\"delete\">" + ldpL2VPNDTO.getInstanceName() + "</instance-name>\n" + AppUtils.NETWORK_INSTANCES_SUFFIX + AppUtils.EDIT_RPC_SUFFIX;
            }
            String vplsInstanceConfig = "", vplsPeersConfig = "", vplsInterfaceRequest = "", interfaceSwitchportRequest = "";
            if (ldpL2VPNDTO.getVplsDescription() != null || ldpL2VPNDTO.getVplsIdentifier() != null) {
                vplsInstanceConfig = "<vpls-instance xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-l2vpn-vpls\">\n <config xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-l2vpn-vpls\">\n";
                if (ldpL2VPNDTO.getVplsDescription() != null) {
                    vplsInstanceConfig += "<vpls-description>" + ldpL2VPNDTO.getVplsDescription() + "</vpls-description>\n";
                }
                if (ldpL2VPNDTO.getVplsIdentifier() != null) {
                    vplsInstanceConfig += "<vpls-identifier>" + ldpL2VPNDTO.getVplsIdentifier() + "</vpls-identifier>\n";
                }
                vplsInstanceConfig += "</config>";
            }
            if (ldpL2VPNDTO.getInterfaceList() != null && !ldpL2VPNDTO.getInterfaceList().isEmpty()) {
                vplsInterfaceRequest = getVplsInterfaceConfig(ldpL2VPNDTO);
                interfaceSwitchportRequest = getInterfaceSwitchportRequest(ldpL2VPNDTO.getInterfaceList());
            }
            if (ldpL2VPNDTO.getPeerAddressList() != null && !ldpL2VPNDTO.getPeerAddressList().isEmpty()) {
                vplsPeersConfig = getVplsPeersConfig(ldpL2VPNDTO.getPeerAddressList(), ldpL2VPNDTO.getPeerType());
            }
            return AppUtils.OCNOS_EDIT_RPC_PREFIX + AppUtils.NETWORK_INSTANCES_PREFIX + instanceName + instanceType + configRequest + vplsInstanceConfig + vplsPeersConfig + AppUtils.NETWORK_INSTANCES_SUFFIX + interfaceSwitchportRequest + vplsInterfaceRequest + AppUtils.EDIT_RPC_SUFFIX;
        } else {
            if (ldpL2VPNDTO.getIsDelete() != null && ldpL2VPNDTO.getIsDelete()) {
                return AppUtils.OCNOS_EDIT_RPC_PREFIX + AppUtils.VPWS_PREFIX + "<instance-name operation=\"delete\">" + ldpL2VPNDTO.getInstanceName() + "</instance-name>\n" + AppUtils.VPWS_SUFFIX + AppUtils.EDIT_RPC_SUFFIX;
            }
            String vpwsInstanceConfig = "", pseudowireIdentifier = "", peerAddress = "", vpwsInterfaceRequest = "";
            if (ldpL2VPNDTO.getPeerAddressList() != null || ldpL2VPNDTO.getVplsIdentifier() != null) {
                vpwsInstanceConfig = "<vpws-instance xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-l2vpn-vpws\">\n" +
                        " <pseudowire xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-l2vpn-vpws\">\n";
                if (ldpL2VPNDTO.getVplsIdentifier() != null) {
                    pseudowireIdentifier = "<pseudowire-identifier>" + ldpL2VPNDTO.getVplsIdentifier() + "</pseudowire-identifier>\n";
                }
                if (ldpL2VPNDTO.getPeerAddressList() != null && !ldpL2VPNDTO.getPeerAddressList().isEmpty()) {
                    peerAddress += "<peer-address>" + ldpL2VPNDTO.getPeerAddressList().get(0) + "</peer-address>\n";
                }
                vpwsInstanceConfig = vpwsInstanceConfig + pseudowireIdentifier + peerAddress + "<config xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-l2vpn-vpws\">" + pseudowireIdentifier + peerAddress + "</config>";
            }
            if (ldpL2VPNDTO.getInterfaceList() != null && !ldpL2VPNDTO.getInterfaceList().isEmpty()) {
                vpwsInterfaceRequest = getVpwsInterfaceConfig(ldpL2VPNDTO);
            }
            return AppUtils.OCNOS_EDIT_RPC_PREFIX + AppUtils.NETWORK_INSTANCES_PREFIX + instanceName + instanceType + configRequest + vpwsInstanceConfig + vpwsInterfaceRequest + AppUtils.NETWORK_VPWS_INSTANCES_SUFFIX + AppUtils.EDIT_RPC_SUFFIX;
        }
    }

    private String getInterfaceSwitchportRequest(List<L2VPNInterfaceListDTO> interfaceList) {
        String interfaceSwitchportRequest = "", interfaceEndTag = "";
        if (interfaceList.size() > 0) {
            interfaceSwitchportRequest = "<interfaces xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-interface\">\n";
            interfaceEndTag = "</interfaces>\n";
        }
        for (L2VPNInterfaceListDTO l2VPNInterfaceListDTO : interfaceList) {
            String interfaceTag = "<name>" + l2VPNInterfaceListDTO.getInterfaceName() + "</name>\n";
            interfaceSwitchportRequest += "<interface>\n" + interfaceTag + "<config>\n" + interfaceTag + "<switchport-status>true</switchport-status>\n</config>\n</interface>\n";
        }
        return interfaceSwitchportRequest + interfaceEndTag;
    }

    private String getVpwsInterfaceConfig(OcnosL2VPNDTO ldpL2VPNDTO) {
        String interfaceNode = "", interfaceName = "", instanceName = "", serviceTemplateName = "", serviceTemplateRequest = "";
        for (L2VPNInterfaceListDTO l2VPNInterfaceListDTO : ldpL2VPNDTO.getInterfaceList()) {
            interfaceName = "<name>" + l2VPNInterfaceListDTO.getInterfaceName() + "</name>\n";
            interfaceNode = "<interface xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-l2vpn-vpws\">\n" + interfaceName + "<config xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-l2vpn-vpws\">\n" + interfaceName + "</config>\n";
            instanceName = "<pseudowire-name>" + ldpL2VPNDTO.getInstanceName() + "</pseudowire-name>\n";
            serviceTemplateRequest = "<service-template-mapping xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-l2vpn-vpws\">\n" + instanceName + "<config xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-l2vpn-vpws\">" + instanceName;
            if (ldpL2VPNDTO.getPseudowireLinkMode() != null) {
                serviceTemplateRequest += "<pseudowire-link-mode>" + ldpL2VPNDTO.getPseudowireLinkMode() + "</pseudowire-link-mode>\n";
            }
            if (l2VPNInterfaceListDTO.getServiceTemplateName() != null) {
                serviceTemplateRequest += "<service-template-name>" + l2VPNInterfaceListDTO.getServiceTemplateName() + "</service-template-name>\n";
            }
            serviceTemplateRequest += "</config>\n </service-template-mapping>\n </interface>\n";
        }
        return AppUtils.VPWS_PREFIX + interfaceNode + serviceTemplateRequest + AppUtils.VPWS_SUFFIX;
    }

    private String getVplsInterfaceConfig(OcnosL2VPNDTO ldpL2VPNDTO) {
        String interfaceNode = "", vplsNameNode = "", serviceTemplateName = "", serviceTemplateRequest = "";
        for (L2VPNInterfaceListDTO l2vpnInterfaceListDTO : ldpL2VPNDTO.getInterfaceList()) {
            interfaceNode = "<interface-name>" + l2vpnInterfaceListDTO.getInterfaceName() + "</interface-name>\n";
            vplsNameNode = "<vpls-name>" + ldpL2VPNDTO.getInstanceName() + "</vpls-name>\n";
            if (l2vpnInterfaceListDTO.getInterfaceName() != null) {
                serviceTemplateName = "<service-template-name>" + l2vpnInterfaceListDTO.getServiceTemplateName() + "</service-template-name>\n";
            }
            serviceTemplateRequest += "<service-template-mapping xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-l2vpn-vpls\">\n" + interfaceNode + vplsNameNode + serviceTemplateName + "<config xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-l2vpn-vpls\">\n" + interfaceNode + vplsNameNode + serviceTemplateName + "</config>\n </service-template-mapping>\n";
        }
        return AppUtils.VPLS_PREFIX + serviceTemplateRequest + AppUtils.VPLS_SUFFIX;
    }

    private String getVplsPeersConfig(List<String> peerAddressList, String peerType) {
        String vplsPeersConfig = "", address = "";
        for (String peerAddress : peerAddressList) {
            address = "<peer-address>" + peerAddress + "</peer-address>\n";
            vplsPeersConfig += "<vpls-peer xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-l2vpn-vpls\">\n" + address;
            vplsPeersConfig += "<config xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-l2vpn-vpls\">\n" + address;
            if (peerType.equalsIgnoreCase("manual")) {
                vplsPeersConfig += AppUtils.PEER_TYPE_MANUAL;
            }
            vplsPeersConfig += "</config>\n </vpls-peer>\n";
            if (peerType.equalsIgnoreCase("bgp")) {
                vplsPeersConfig += AppUtils.PEER_TYPE_BGP;
            } else if (peerType.equalsIgnoreCase("ldp")) {
                vplsPeersConfig += AppUtils.PEER_TYPE_LDP;
            }
        }
        return AppUtils.VPLS_PEERS_PREFIX + vplsPeersConfig + AppUtils.VPLS_PEERS_SUFFIX;
    }

    private void updateOcnosLdpTransportEntity(OcnosLdpTransportAddressDTO transportAddressDTO) {
        List<OcnosLdpTransportAddressEntity> ocnosLdpTransportAddressEntityList = new ArrayList<>();
        transportAddressDTO.getConfig().forEach(config -> {
            Optional<OcnosLdpTransportAddressEntity> ocnosLdpTransportAddressEntityOptional = ocnosLdpTransportAddressRepository.findByDeviceIdAndLabelSpaceIdentifier(transportAddressDTO.getDeviceId(), config.getLabelSpaceIdentifier());
            OcnosLdpTransportAddressEntity ocnosLdpTransportAddressEntity = OcnosLdpTransportAddressEntity.getOcnosLdpTransportEntityEntityObj(ocnosLdpTransportAddressEntityOptional, transportAddressDTO.getDeviceId(), config);
            ocnosLdpTransportAddressEntityList.add(ocnosLdpTransportAddressEntity);
        });
        ocnosLdpTransportAddressRepository.saveAll(ocnosLdpTransportAddressEntityList);
    }

    private String createOcnosLdpTransportAddressNetconfRequest(OcnosLdpTransportAddressDTO transportAddressDTO) {
        String transportAddressRequest = "", labelSpaceIdentifier = "", configRequest = "";
        for (OcnosLdpTransportAddressConfigDTO config : transportAddressDTO.getConfig()) {
            if (config.getLabelSpaceIdentifier() != null) {
                labelSpaceIdentifier = "<label-space-identifier>" + config.getLabelSpaceIdentifier() + "</label-space-identifier>\n";
            }
            transportAddressRequest += "<transport-address>" + labelSpaceIdentifier;

            if (config.getTransportAddressIpv4() != null || config.getTransportAddressIpv6() != null) {
                configRequest = "<config xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ldp\">\n" + labelSpaceIdentifier;
                if (config.getTransportAddressIpv4() != null) {
                    configRequest += "<transport-address-ipv4>" + config.getTransportAddressIpv4() + "</transport-address-ipv4>\n";
                }
                if (config.getTransportAddressIpv6() != null) {
                    configRequest += "<transport-address-ipv6>" + config.getTransportAddressIpv6() + "</transport-address-ipv6>\n";
                }
                configRequest += "</config>\n";
            }
        }

        if (!transportAddressRequest.isEmpty()) {
            transportAddressRequest = transportAddressRequest + configRequest + "</transport-address>\n";
        }
        return AppUtils.OCNOS_EDIT_RPC_PREFIX + "<ldp xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ldp\">\n" + transportAddressRequest + "</ldp>" + AppUtils.EDIT_RPC_SUFFIX;
    }

    private void updateOcnosLdpInterfaceEntity(LdpInterfaceDTO ldpInterfaceDTO) {
        Optional<OcnosLdpInterfaceEntity> ocnosLdpInterfaceEntityOptional = ocnosLdpInterfaceRepository.findByDeviceIdAndName(ldpInterfaceDTO.getDeviceId(), ldpInterfaceDTO.getName());
        OcnosLdpInterfaceEntity ocnosLdpInterfaceEntity = OcnosLdpInterfaceEntity.getOcnosLdpInterfaceEntityObj(ocnosLdpInterfaceEntityOptional, ldpInterfaceDTO);
        ocnosLdpInterfaceRepository.save(ocnosLdpInterfaceEntity);
    }

    private String createOcnosLdpInterfaceNetconfRequest(LdpInterfaceDTO ldpInterfaceDTO, boolean isDelete) {
        if (isDelete) {
            return AppUtils.OCNOS_EDIT_RPC_PREFIX + "<ldp xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ldp\">\n" + "<interfaces xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ldp\">\n" + "<interface operation=\"delete\">\n" + "<name>" + ldpInterfaceDTO.getName() + "</name>\n" + "</interface>\n" + "</interfaces>\n" + "</ldp>" + AppUtils.EDIT_RPC_SUFFIX;
        }

        String nameRequest = "<name>" + ldpInterfaceDTO.getName() + "</name>\n";
        String configRequest = "<config xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ldp\">\n", helloTimersRequest = "", sessionTimersRequest = "", labelManagementRequest = "", mplsRequest = "";
        Boolean isMplsNeeded = false;
        if (ldpInterfaceDTO.getEnableLdpIpv4() != null) {
            configRequest += "<enable-ldp-ipv4>" + ldpInterfaceDTO.getEnableLdpIpv4() + "</enable-ldp-ipv4>\n";
            isMplsNeeded = true;
        }
        if (ldpInterfaceDTO.getEnableLdpIpv6() != null) {
            configRequest += "<enable-ldp-ipv6>" + ldpInterfaceDTO.getEnableLdpIpv6() + "</enable-ldp-ipv6>\n";
            isMplsNeeded = true;
        }
        if (ldpInterfaceDTO.getMulticastHelloDisable() != null) {
            configRequest += "<multicast-hello-disable>" + ldpInterfaceDTO.getMulticastHelloDisable() + "</multicast-hello-disable>\n";
        }
        if (ldpInterfaceDTO.getMaximumPduLength() != null) {
            configRequest += "<maximum-pdu-length>" + ldpInterfaceDTO.getMaximumPduLength() + "</maximum-pdu-length>\n";
        }
        if (ldpInterfaceDTO.getLdpIgpSyncDelayInterval() != null) {
            configRequest += "<ldp-igp-sync-delay-interval>" + ldpInterfaceDTO.getLdpIgpSyncDelayInterval() + "</ldp-igp-sync-delay-interval>\n";
        }
        configRequest += "</config>\n";

        if (ldpInterfaceDTO.getHelloInterval() != null) {
            helloTimersRequest += "<hello-interval>" + ldpInterfaceDTO.getHelloInterval() + "</hello-interval>\n";
        }
        if (ldpInterfaceDTO.getHelloHoldtime() != null) {
            helloTimersRequest += "<hello-holdtime>" + ldpInterfaceDTO.getHelloHoldtime() + "</hello-holdtime>\n";
        }

        if (!helloTimersRequest.isEmpty()) {
            helloTimersRequest = "<hello-timers xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ldp\">\n <config xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ldp\">\n" + helloTimersRequest + "</config>\n </hello-timers>\n";
        }
        if (ldpInterfaceDTO.getKeepaliveTimeout() != null) {
            sessionTimersRequest += "<keepalive-timeout>" + ldpInterfaceDTO.getKeepaliveTimeout() + "</keepalive-timeout>\n";
        }
        if (ldpInterfaceDTO.getKeepaliveInterval() != null) {
            sessionTimersRequest += "<keepalive-interval>" + ldpInterfaceDTO.getKeepaliveInterval() + "</keepalive-interval>\n";
        }

        if (!sessionTimersRequest.isEmpty()) {
            sessionTimersRequest = "<session-timers xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ldp\">\n <config xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ldp\">\n" + sessionTimersRequest + "</config>\n </session-timers>\n";
        }
        if (ldpInterfaceDTO.getInterfaceAdvertisementMode() != null) {
            labelManagementRequest += "<interface-advertisement-mode>" + ldpInterfaceDTO.getInterfaceAdvertisementMode() + "</interface-advertisement-mode>\n";
        }
        if (ldpInterfaceDTO.getInterfaceRetentionMode() != null) {
            labelManagementRequest += "<interface-retention-mode>" + ldpInterfaceDTO.getInterfaceRetentionMode() + "</interface-retention-mode>\n";
        }
        if (!labelManagementRequest.isEmpty()) {
            labelManagementRequest = "<label-management xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ldp\">\n <config xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ldp\">\n" + labelManagementRequest + "</config>\n </label-management>\n";
        }
        if (isMplsNeeded) {
            mplsRequest = AppUtils.OCNOS_MPLS_PREFIX + "<name>" + ldpInterfaceDTO.getName() + "</name>" + AppUtils.OCNOS_MPLS_LABEL_SWITCHING_PREFIX + "<enable></enable>" + AppUtils.OCNOS_MPLS_SUFFIX;
        }
        return AppUtils.OCNOS_EDIT_RPC_PREFIX + AppUtils.LDP_INTERFACE_PROCESS_PREFIX + nameRequest + configRequest + helloTimersRequest + sessionTimersRequest + labelManagementRequest + AppUtils.OCNOS_LDP_INTERFACE_SUFFIX + mplsRequest + AppUtils.EDIT_RPC_SUFFIX;
    }

    @Override
    public ResponseEntity<Object> configureL2vpnServiceTemplate(OcnosL2VPNServiceTemplateDTO ocnosL2VPNServiceTemplateDTO) {
        Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(ocnosL2VPNServiceTemplateDTO.getDeviceId());
        if (devicesEntityOptional.isPresent()) {
            DevicesEntity devicesEntity = devicesEntityOptional.get();
            NetConfRequestDTO netConfRequestDTO = createNetconfRequest(devicesEntity, createOcnosL2VPNServiceTemplateNetconfRequest(ocnosL2VPNServiceTemplateDTO));
            String result = getConfiguration(netConfRequestDTO).toString();
            int statusCode;
            if (result.contains("error") || result.contains("Error")) {
                commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.SERVICE_TEMPLATE_CONFIG_FAIL_DESC, AppUtils.INTERFACE_CONFIG_FAIL_ALARM_TYPE, devicesEntity.getDeviceId(), result, "400");
                statusCode = 400;
            } else {
                NetConfRequestDTO netConfCommitRequest = createNetconfRequest(devicesEntity, "<rpc>\n  <commit/>\n</rpc>");
                result = getConfiguration(netConfCommitRequest).toString();

                if (result.contains("error") || result.contains("Error")) {
                    statusCode = 400;
                    commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.SERVICE_TEMPLATE_CONFIG_FAIL_DESC, AppUtils.INTERFACE_CONFIG_FAIL_ALARM_TYPE, devicesEntity.getDeviceId(), result, "400");
                    return ResponseEntity.ok(new BaseResponseDTO(result, statusCode));
                }
                if (ocnosL2VPNServiceTemplateDTO.getIsDelete() != null && ocnosL2VPNServiceTemplateDTO.getIsDelete()) {
                    // Delete ocnos interface entity
                    deleteOcnosL2VPNServiceTemplateEntity(ocnosL2VPNServiceTemplateDTO);
                } else {
                    // Update ocnos interface entity
                    updateOcnosL2VPNServiceTemplateEntity(ocnosL2VPNServiceTemplateDTO);
                }

                commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.SERVICE_TEMPLATE_CONFIG_DESC, AppUtils.INTERFACE_CONFIG_ALARM_TYPE, devicesEntity.getDeviceId(), result, "200");
                statusCode = 200;
            }
            return ResponseEntity.ok(new BaseResponseDTO(result, statusCode));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Bad Request: Given device is not found", 400));
    }

    private void deleteOcnosL2VPNServiceTemplateEntity(OcnosL2VPNServiceTemplateDTO ocnosL2VPNServiceTemplateDTO) {
        Optional<ServiceTemplateEntity> serviceTemplateEntityOptional = serviceTemplateRepository.findByDeviceIdAndName(ocnosL2VPNServiceTemplateDTO.getDeviceId(), ocnosL2VPNServiceTemplateDTO.getName());
        if (serviceTemplateEntityOptional.isPresent()) {
            serviceTemplateRepository.delete(serviceTemplateEntityOptional.get());
        }
    }

    private void updateOcnosL2VPNServiceTemplateEntity(OcnosL2VPNServiceTemplateDTO ocnosL2VPNServiceTemplateDTO) {
        Optional<ServiceTemplateEntity> serviceTemplateEntityOptional = serviceTemplateRepository.findByDeviceIdAndName(ocnosL2VPNServiceTemplateDTO.getDeviceId(), ocnosL2VPNServiceTemplateDTO.getName());
        ServiceTemplateEntity serviceTemplateEntity = ServiceTemplateEntity.getOcnosL2VPNServiceTemplateObj(serviceTemplateEntityOptional, ocnosL2VPNServiceTemplateDTO);
        serviceTemplateRepository.save(serviceTemplateEntity);
    }

    private String createOcnosL2VPNServiceTemplateNetconfRequest(OcnosL2VPNServiceTemplateDTO ocnosL2VPNServiceTemplateDTO) {
        if (ocnosL2VPNServiceTemplateDTO.getIsDelete() != null && ocnosL2VPNServiceTemplateDTO.getIsDelete()) {
            return AppUtils.OCNOS_EDIT_RPC_PREFIX + AppUtils.L2VPN_SERVICE_TEMPLATE_PREFIX + "<name operation=\"delete\">" + ocnosL2VPNServiceTemplateDTO.getName() + "</name>" + AppUtils.L2VPN_SERVICE_TEMPLATE_SUFFIX + AppUtils.EDIT_RPC_SUFFIX;
        }

        String nameRequest = "<name>" + ocnosL2VPNServiceTemplateDTO.getName() + "</name>\n";
        String configRequest = "<config>\n" + nameRequest;
        if (ocnosL2VPNServiceTemplateDTO.getIsAll() != null && ocnosL2VPNServiceTemplateDTO.getIsAll()) {
            configRequest += "<match-all></match-all>\n";
        }
        if (ocnosL2VPNServiceTemplateDTO.getIsUntagged() != null && ocnosL2VPNServiceTemplateDTO.getIsUntagged()) {
            configRequest += "<match-untagged></match-untagged>\n";
        }
        if (ocnosL2VPNServiceTemplateDTO.getIsOuterVlan() != null && ocnosL2VPNServiceTemplateDTO.getIsOuterVlan()) {
            configRequest += "<match-single-tag-outer-vlan-range>" + ocnosL2VPNServiceTemplateDTO.getOuterVlanRange() + "</match-single-tag-outer-vlan-range>\n";
        }
        if (ocnosL2VPNServiceTemplateDTO.getIsOuterVlan() != null && ocnosL2VPNServiceTemplateDTO.getIsOuterVlan()) {
            configRequest += "<match-single-tag-outer-vlan-range>" + ocnosL2VPNServiceTemplateDTO.getOuterVlanRange() + "</match-single-tag-outer-vlan-range>\n";
        }
        configRequest += "</config>\n";
        if (ocnosL2VPNServiceTemplateDTO.getIsOuterInnerVlan() != null && ocnosL2VPNServiceTemplateDTO.getIsOuterInnerVlan()) {
            configRequest += "<double-tag>\n <match-outer-vlan-id>" + ocnosL2VPNServiceTemplateDTO.getOuterVlanId() + "</match-outer-vlan-id>\n";
            configRequest += "<match-inner-vlan-id>" + ocnosL2VPNServiceTemplateDTO.getOuterVlanId() + "</match-inner-vlan-id>\n";
            configRequest += "<config>\n <match-outer-vlan-id>" + ocnosL2VPNServiceTemplateDTO.getOuterVlanId() + "</match-outer-vlan-id>\n";
            configRequest += "<match-inner-vlan-id>" + ocnosL2VPNServiceTemplateDTO.getOuterVlanId() + "</match-inner-vlan-id>\n </config>\n </double-tag>\n";
        }
        return AppUtils.OCNOS_EDIT_RPC_PREFIX + AppUtils.L2VPN_SERVICE_TEMPLATE_PREFIX + nameRequest + configRequest + AppUtils.L2VPN_SERVICE_TEMPLATE_SUFFIX + AppUtils.EDIT_RPC_SUFFIX;
    }

    @Override
    public ResponseEntity<Object> getL2vpnServiceTemplate(OcnosL2VPNServiceTemplateDTO ocnosL2VPNServiceTemplateDTO) {
        List<ServiceTemplateEntity> serviceTemplateEntityList = serviceTemplateRepository.findByDeviceId(ocnosL2VPNServiceTemplateDTO.getDeviceId());
        return ResponseEntity.ok(serviceTemplateEntityList);
    }

    @Override
    public ResponseEntity<Object> getMapList(String deviceId) {
        List<MapEntity> mapEntityList = mapRepository.findByDeviceId(deviceId);
        return ResponseEntity.ok(mapEntityList);
    }

    @Override
    public ResponseEntity<Object> configureIsisInterface(ISISInterfaceDTO interfaceDTO) {
        Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(interfaceDTO.getDeviceId());
        if (devicesEntityOptional.isPresent()) {
            DevicesEntity devicesEntity = devicesEntityOptional.get();
            NetConfRequestDTO netConfRequestDTO = createNetconfRequest(devicesEntity, createOcnosISISInterfaceNetconfRequest(interfaceDTO));
            String result = getConfiguration(netConfRequestDTO).toString();
            int statusCode;
            if (result.contains("error") || result.contains("Error")) {
                commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.LDP_PEER_CONFIG_FAIL_DESC, AppUtils.INTERFACE_CONFIG_FAIL_ALARM_TYPE, devicesEntity.getDeviceId(), result, "400");
                statusCode = 400;
            } else {
                NetConfRequestDTO netConfCommitRequest = createNetconfRequest(devicesEntity, "<rpc>\n  <commit/>\n</rpc>");
                result = getConfiguration(netConfCommitRequest).toString();

                // Update ocnos interface entity
                updateOcnosISISInterfaceEntity(interfaceDTO);

                commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.LDP_PEER_CONFIG_DESC, AppUtils.INTERFACE_CONFIG_ALARM_TYPE, devicesEntity.getDeviceId(), result, "200");
                statusCode = 200;
            }
            return ResponseEntity.ok(new BaseResponseDTO(result, statusCode));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Bad Request: Given device is not found", 400));
    }

    @Override
    public ResponseEntity<Object> configureOcnosL3VPNBGP(L3VPNBgpRequestDTO l3VPNBgpRequestDTO) {
        Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(l3VPNBgpRequestDTO.getDeviceId());
        if (devicesEntityOptional.isPresent()) {
            DevicesEntity devicesEntity = devicesEntityOptional.get();
            NetConfRequestDTO netConfRequestDTO = createNetconfRequest(devicesEntity, createOcnosL3VPNBGPNetconfRequest(l3VPNBgpRequestDTO));
            String result = getConfiguration(netConfRequestDTO).toString();
            int statusCode;
            if (result.contains("error") || result.contains("Error")) {
                commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.LDP_PEER_CONFIG_FAIL_DESC, AppUtils.INTERFACE_CONFIG_FAIL_ALARM_TYPE, devicesEntity.getDeviceId(), result, "400");
                statusCode = 400;
            } else {
                NetConfRequestDTO netConfCommitRequest = createNetconfRequest(devicesEntity, "<rpc>\n  <commit/>\n</rpc>");
                result = getConfiguration(netConfCommitRequest).toString();

                // Update ocnos interface entity
                updateOcnosL3VPNBgpEntity(l3VPNBgpRequestDTO);

                commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.LDP_PEER_CONFIG_DESC, AppUtils.INTERFACE_CONFIG_ALARM_TYPE, devicesEntity.getDeviceId(), result, "200");
                statusCode = 200;
            }
            return ResponseEntity.ok(new BaseResponseDTO(result, statusCode));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Bad Request: Given device is not found", 400));
    }

    private void updateOcnosL3VPNBgpEntity(L3VPNBgpRequestDTO l3VPNBgpRequestDTO) {
        Optional<OcnosL3VPNBgpEntity> optionalOcnosL3VPNBgpEntity = ocnosL3VPNBgpRepository.findByDeviceIdAndBgpAs(l3VPNBgpRequestDTO.getDeviceId(), l3VPNBgpRequestDTO.getBgpAs());
        OcnosL3VPNBgpEntity ocnosL3VPNBgpEntity = OcnosL3VPNBgpEntity.getOcnosL3VPNBgpObj(optionalOcnosL3VPNBgpEntity, l3VPNBgpRequestDTO);
        ocnosL3VPNBgpRepository.save(ocnosL3VPNBgpEntity);
    }

    private String createOcnosL3VPNBGPNetconfRequest(L3VPNBgpRequestDTO l3VPNBgpRequestDTO) {
        String bgpRequest = "<bgp-as>" + l3VPNBgpRequestDTO.getBgpAs() + "</bgp-as>\n";
        String configRequest = "<config>" + bgpRequest, addressFamilyRequest = "", peerRequest = "";

        if (l3VPNBgpRequestDTO.getRouterId() != null) {
            configRequest += "<router-id>" + l3VPNBgpRequestDTO.getRouterId() + "</router-id>\n";
        }
        if (l3VPNBgpRequestDTO.getClusterId() != null) {
            configRequest += "<cluster-id>" + l3VPNBgpRequestDTO.getClusterId() + "</cluster-id>\n";
        }
        if (l3VPNBgpRequestDTO.getConfederationIdentifier() != null) {
            configRequest += "<confederation-identifier>" + l3VPNBgpRequestDTO.getConfederationIdentifier() + "</confederation-identifier>\n";
        }
        if (l3VPNBgpRequestDTO.getLocalPreference() != null) {
            configRequest += "<local-preference>" + l3VPNBgpRequestDTO.getLocalPreference() + "</local-preference>\n";
        }
        if (l3VPNBgpRequestDTO.getGracefulShutdown() != null) {
            configRequest += "<graceful-shutdown>" + l3VPNBgpRequestDTO.getGracefulShutdown() + "</graceful-shutdown>\n";
        }
        if (l3VPNBgpRequestDTO.getGracefulShutdownCapable() != null) {
            configRequest += "<graceful-shutdown-capable>" + l3VPNBgpRequestDTO.getGracefulShutdownCapable() + "</graceful-shutdown-capable>\n";
        }
        if (l3VPNBgpRequestDTO.getGracefulShutdownLocalPreference() != null) {
            configRequest += "<graceful-shutdown-local-preference>" + l3VPNBgpRequestDTO.getGracefulShutdownLocalPreference() + "</graceful-shutdown-local-preference>\n";
        }
        if (l3VPNBgpRequestDTO.getInboundRouteFilterEnable() != null) {
            configRequest += "<inbound-route-filter-enable>" + l3VPNBgpRequestDTO.getInboundRouteFilterEnable() + "</inbound-route-filter-enable>\n";
        }
        if (l3VPNBgpRequestDTO.getLogNeighborChanges() != null) {
            configRequest += "<log-neighbor-changes>" + l3VPNBgpRequestDTO.getLogNeighborChanges() + "</log-neighbor-changes>\n";
        }
        if (l3VPNBgpRequestDTO.getScanInterval() != null) {
            configRequest += "<scan-interval>" + l3VPNBgpRequestDTO.getScanInterval() + "</scan-interval>\n";
        }
        if (l3VPNBgpRequestDTO.getBestPathDontCompareOriginator() != null) {
            configRequest += "<best-path-dont-compare-originator>" + l3VPNBgpRequestDTO.getBestPathDontCompareOriginator() + "</best-path-dont-compare-originator>\n";
        }
        if (l3VPNBgpRequestDTO.getNoBestPathTieBreak() != null) {
            configRequest += "<no-best-path-tie-break>" + l3VPNBgpRequestDTO.getNoBestPathTieBreak() + "</no-best-path-tie-break>\n";
        }
        if (l3VPNBgpRequestDTO.getEnableDeterministicMed() != null) {
            configRequest += "<enable-deterministic-med>" + l3VPNBgpRequestDTO.getEnableDeterministicMed() + "</enable-deterministic-med>\n";
        }
        if (l3VPNBgpRequestDTO.getEnforceFirstAsForEbgp() != null) {
            configRequest += "<enforce-first-as-for-ebgp>" + l3VPNBgpRequestDTO.getEnforceFirstAsForEbgp() + "</enforce-first-as-for-ebgp>\n";
        }
        if (l3VPNBgpRequestDTO.getNoExternalFailOver() != null) {
            configRequest += "<no-external-fail-over>" + l3VPNBgpRequestDTO.getNoExternalFailOver() + "</no-external-fail-over>\n";
        }
        if (l3VPNBgpRequestDTO.getLocalAsCount() != null) {
            configRequest += "<local-as-count>" + l3VPNBgpRequestDTO.getLocalAsCount() + "</local-as-count>\n";
        }
        if (l3VPNBgpRequestDTO.getNoClientRouteReflection() != null) {
            configRequest += "<no-client-route-reflection>" + l3VPNBgpRequestDTO.getNoClientRouteReflection() + "</no-client-route-reflection>\n";
        }
        if (l3VPNBgpRequestDTO.getMedType() != null) {
            configRequest += "<med-type>" + l3VPNBgpRequestDTO.getMedType() + "</med-type>\n";
        }
        if (l3VPNBgpRequestDTO.getMultiPathRelax() != null) {
            configRequest += "<multi-path-relax>" + l3VPNBgpRequestDTO.getMultiPathRelax() + "</multi-path-relax>\n";
        }
        if (l3VPNBgpRequestDTO.getPeerAsNumber() != null) {
            configRequest += "<peer-as-number>" + l3VPNBgpRequestDTO.getPeerAsNumber() + "</peer-as-number>\n";
        }
        if (l3VPNBgpRequestDTO.getEnableMplsNexthopTracking() != null) {
            configRequest += "<enable-mpls-nexthop-tracking>" + l3VPNBgpRequestDTO.getEnableMplsNexthopTracking() + "</enable-mpls-nexthop-tracking>\n";
        }
        if (l3VPNBgpRequestDTO.getIgnoreAigpForBestpath() != null) {
            configRequest += "<ignore-aigp-for-bestpath>" + l3VPNBgpRequestDTO.getIgnoreAigpForBestpath() + "</ignore-aigp-for-bestpath>\n";
        }
        configRequest += "</config>\n";

        if (l3VPNBgpRequestDTO.getAddressFamily() != null && !l3VPNBgpRequestDTO.getAddressFamily().isEmpty()) {
            for (AddressFamilyDTO addressFamilyDTO : l3VPNBgpRequestDTO.getAddressFamily()) {
                String addressFamilyFields = "";
                addressFamilyRequest += "<address-family>\n";
                if (addressFamilyDTO.getAfi() != null) {
                    addressFamilyFields += "<afi>" + addressFamilyDTO.getAfi() + "</afi>\n";
                }
                if (addressFamilyDTO.getSafi() != null) {
                    addressFamilyFields += "<safi>" + addressFamilyDTO.getSafi() + "</safi>\n";
                }
                addressFamilyRequest = addressFamilyRequest + addressFamilyFields + "<config>\n" + addressFamilyFields + "</config>\n";

                for (String aggregateAddress : addressFamilyDTO.getAggregateAddressList()) {
                    String aggregateAddressTag = "<aggregate-address>" + aggregateAddress + "</aggregate-address>\n";
                    addressFamilyRequest += "<aggregate-address-list>\n " + aggregateAddressTag + "<config>\n" + aggregateAddressTag + "</config>\n </aggregate-address-list>\n";
                }
                for (String routeRedistribute : addressFamilyDTO.getRouteRedistributeList()) {
                    String protocolTypeTag = "<protocol-type>" + routeRedistribute + "</protocol-type>\n";
                    addressFamilyRequest += "<route-redistribute-list>\n " + protocolTypeTag + "<config>\n" + protocolTypeTag + "</config>\n </route-redistribute-list>\n";
                }
                for (AddressFamilyDistanceDTO addressFamilyDistanceDTO : addressFamilyDTO.getDistance()) {
                    String addressFamilyDistanceFields = "";
                    if (addressFamilyDistanceDTO.getEbgp() != null) {
                        addressFamilyDistanceFields += "<ebgp>" + addressFamilyDistanceDTO.getEbgp() + "</ebgp>\n";
                    }
                    if (addressFamilyDistanceDTO.getIbgp() != null) {
                        addressFamilyDistanceFields += "<ibgp>" + addressFamilyDistanceDTO.getIbgp() + "</ibgp>\n";
                    }
                    if (addressFamilyDistanceDTO.getLocal() != null) {
                        addressFamilyDistanceFields += "<local>" + addressFamilyDistanceDTO.getLocal() + "</local>\n";
                    }
                    addressFamilyDistanceFields = "<distance>\n" + addressFamilyDistanceFields + "<config>" + addressFamilyDistanceFields + "</config>\n </distance>\n";
                    addressFamilyRequest += addressFamilyDistanceFields;
                }
                for (String maximumPath : addressFamilyDTO.getMaximumPath()) {
                    addressFamilyRequest += "<maximum-paths>\n <config>\n <ibgp-max-path>" + maximumPath + "</ibgp-max-path>\n </config>\n </maximum-paths>\n";
                }
                addressFamilyRequest += "</address-family>\n";
            }
        }
        if (l3VPNBgpRequestDTO.getPeer() != null && !l3VPNBgpRequestDTO.getPeer().isEmpty()) {
            for (BgpPeerDTO peerDTO : l3VPNBgpRequestDTO.getPeer()) {
                String peerFields = "", peerAddress = "<peer-address>" + peerDTO.getPeerAddress() + "</peer-address>\n";
                peerRequest += "<peer>\n" + peerAddress;
                if (peerDTO.getPeerAs() != null) {
                    peerFields += "<peer-as>" + peerDTO.getPeerAs() + "</peer-as>\n";
                }
                peerRequest = peerRequest + "<config>\n" + peerAddress + peerFields + "</config>\n </peer>\n";
            }
        }

        return AppUtils.OCNOS_EDIT_RPC_PREFIX + AppUtils.BGP_INSTANCE_PREFIX + bgpRequest + configRequest + addressFamilyRequest + peerRequest + AppUtils.BGP_INSTANCE_SUFFIX + AppUtils.EDIT_RPC_SUFFIX;
    }

    private void updateOcnosISISInterfaceEntity(ISISInterfaceDTO interfaceDTO) {
        Optional<OcnosISISInterfaceEntity> interfaceEntityOptional = ocnosISISInterfaceRepository.findByDeviceIdAndInterfaceName(interfaceDTO.getDeviceId(), interfaceDTO.getInterfaceName());
        OcnosISISInterfaceEntity isisInterfaceEntity = OcnosISISInterfaceEntity.getOcnosISISInterfaceObj(interfaceEntityOptional, interfaceDTO);
        ocnosISISInterfaceRepository.save(isisInterfaceEntity);
    }

    private String createOcnosISISInterfaceNetconfRequest(ISISInterfaceDTO interfaceDTO) {
        String nameRequest = "<name>" + interfaceDTO.getInterfaceName() + "</name>\n";
        String configRequest = "<config xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-isis\">\n" + nameRequest + "</config>\n",
                paramConfigRequest = "";
        if (interfaceDTO.getLevel() != null) {
            paramConfigRequest += " <level>" + interfaceDTO.getLevel() + "</level>\n";
        }
        if (interfaceDTO.getAuthentication() != null) {
            paramConfigRequest += "<authentication>" + interfaceDTO.getAuthentication() + "</authentication>\n";
        }
        if (interfaceDTO.getBfd() != null) {
            paramConfigRequest += "<bfd>" + interfaceDTO.getBfd() + "</bfd>\n";
        }
        if (interfaceDTO.getCircuitType() != null) {
            paramConfigRequest += "<circuit-type>" + interfaceDTO.getCircuitType() + "</circuit-type>\n";
        }
        if (interfaceDTO.getCsnpInterval() != null) {
            paramConfigRequest += "<csnp-interval>" + interfaceDTO.getCsnpInterval() + "</csnp-interval>\n";
        }
        if (interfaceDTO.getFastReroute() != null) {
            paramConfigRequest += "<fast-reroute>" + interfaceDTO.getFastReroute() + "</fast-reroute>\n";
        }
        if (interfaceDTO.getHello() != null) {
            paramConfigRequest += "<hello>" + interfaceDTO.getHello() + "</hello>\n";
        }
        if (interfaceDTO.getHelloInterval() != null) {
            paramConfigRequest += "<hello-interval>" + interfaceDTO.getHelloInterval() + "</hello-interval>\n";
        }
        if (interfaceDTO.getHelloMultiplier() != null) {
            paramConfigRequest += "<hello-multiplier>" + interfaceDTO.getFastReroute() + "</hello-multiplier>\n";
        }
        if (interfaceDTO.getLspInterval() != null) {
            paramConfigRequest += "<lsp-interval>" + interfaceDTO.getLspInterval() + "</lsp-interval>\n";
        }
        if (interfaceDTO.getMeshGroup() != null) {
            paramConfigRequest += "<mesh-group>" + interfaceDTO.getMeshGroup() + "</mesh-group>\n";
        }
        if (interfaceDTO.getMetric() != null) {
            paramConfigRequest += "<metric>" + interfaceDTO.getMetric() + "</metric>\n";
        }
        if (interfaceDTO.getNetwork() != null) {
            paramConfigRequest += "<network>" + interfaceDTO.getNetwork() + "</network>\n";
        }
        if (interfaceDTO.getPassword() != null) {
            paramConfigRequest += "<password>" + interfaceDTO.getPassword() + "</password>\n";
        }
        if (interfaceDTO.getFastReroute() != null) {
            paramConfigRequest += "<fast-reroute>" + interfaceDTO.getFastReroute() + "</fast-reroute>\n";
        }
        if (interfaceDTO.getPriority() != null) {
            paramConfigRequest += "<priority>" + interfaceDTO.getPriority() + "</priority>\n";
        }
        if (interfaceDTO.getRestartHelloInterval() != null) {
            paramConfigRequest += "<restart-hello-interval>" + interfaceDTO.getRestartHelloInterval() + "</restart-hello-interval>\n";
        }
        if (interfaceDTO.getRetransmitInterval() != null) {
            paramConfigRequest += "<retransmit-interval>" + interfaceDTO.getRetransmitInterval() + "</retransmit-interval>\n";
        }
        if (interfaceDTO.getTag() != null) {
            paramConfigRequest += "<tag>" + interfaceDTO.getTag() + "</tag>\n";
        }
        if (interfaceDTO.getTeMetric() != null) {
            paramConfigRequest += "<te-metric>" + interfaceDTO.getTeMetric() + "</te-metric>\n";
        }
        if (interfaceDTO.getWideMetric() != null) {
            paramConfigRequest += "<wide-metric>" + interfaceDTO.getWideMetric() + "</wide-metric>\n";
        }

        if (!paramConfigRequest.isEmpty()) {
            paramConfigRequest = "<interface-parameters xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-isis\">\n<level-info>\n<level>" + interfaceDTO.getLevel() + "</level>\n<config xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-isis\">\n" + paramConfigRequest + "</config>\n</level-info>\n</interface-parameters>\n";
        }
        return AppUtils.OCNOS_EDIT_RPC_PREFIX + AppUtils.ISIS_INTERFACE_PREFIX + nameRequest + configRequest + paramConfigRequest + AppUtils.ISIS_INTERFACE_SUFFIX + AppUtils.EDIT_RPC_SUFFIX;
    }

    @Override
    public ResponseEntity<Object> getOcnosLdpList(LdpInterfaceDTO ldpInterfaceDTO) {
        OcnosLdpResponseDTO ocnosLdpResponseDTO = new OcnosLdpResponseDTO();
        Optional<OcnosLdpPeersEntity> ldpPeersEntity = ocnosLdpPeersRepository.findByDeviceId(ldpInterfaceDTO.getDeviceId());
        List<OcnosLdpInterfaceEntity> ocnosLdpInterfaceEntities = ocnosLdpInterfaceRepository.findByDeviceId(ldpInterfaceDTO.getDeviceId());
        Optional<OcnosLdpInstanceEntity> ocnosLdpInstanceEntities = ocnosLdpInstanceRepository.findByDeviceId(ldpInterfaceDTO.getDeviceId());
        OcnosLdpTransportAddressEntity ocnosLdpTransportAddressEntity = ocnosLdpTransportAddressRepository.findByDeviceId(ldpInterfaceDTO.getDeviceId());
        List<OcnosLdpTargetedPeerEntity> ocnosLdpTargetedPeerEntities = ocnosLdpTargetedPeerRepository.findByDeviceId(ldpInterfaceDTO.getDeviceId());
        if (ldpPeersEntity.isPresent()) {
            ocnosLdpResponseDTO.setOcnosLdpPeers(new LdpPeersDTO(ldpPeersEntity.get()));
        }
        if (!ocnosLdpInterfaceEntities.isEmpty()) {
            ocnosLdpResponseDTO.setOcnosLdpInterface(LdpInterfaceDTO.getLdpInterfaceList(ocnosLdpInterfaceEntities));
        }
        if (ocnosLdpInstanceEntities.isPresent()) {
            ocnosLdpResponseDTO.setOcnosLdpInstance(new LdpInstanceDTO(ocnosLdpInstanceEntities.get()));
        }
        if (ocnosLdpTransportAddressEntity != null) {
            ocnosLdpResponseDTO.setOcnosLdpTransportAddressConfig(new OcnosLdpTransportAddressDTO(ocnosLdpTransportAddressEntity));
        }
        if (!ocnosLdpTargetedPeerEntities.isEmpty()) {
            ocnosLdpResponseDTO.setOcnosLdpTargetedPeers(ocnosLdpTargetedPeerEntities);
        }
        return ResponseEntity.ok(ocnosLdpResponseDTO);
    }

    @Override
    public ResponseEntity<Object> getOcnosIsisList(OspfInstanceRequestDTO ospfInstanceRequestDTO) {
        List<ISISInstanceDTO> isisInstanceDTOS = new ArrayList<>();
        List<ISISInterfaceDTO> isisInterfaceDTOS = new ArrayList<>();
        List<OcnosISISInstanceEntity> ocnosISISInstanceEntity = ocnosISISInstanceRepository.findByDeviceId(ospfInstanceRequestDTO.getDeviceId());
        List<OcnosISISInterfaceEntity> ocnosISISInterfaceEntity = ocnosISISInterfaceRepository.findByDeviceId(ospfInstanceRequestDTO.getDeviceId());
        ocnosISISInstanceEntity.forEach(ocnosISISInstance -> {
            isisInstanceDTOS.add(new ISISInstanceDTO(ocnosISISInstance));
        });
        ocnosISISInterfaceEntity.forEach(ocnosISISInterface -> {
            isisInterfaceDTOS.add(new ISISInterfaceDTO(ocnosISISInterface));
        });

        return ResponseEntity.ok(new ISISListDTO(isisInstanceDTOS, isisInterfaceDTOS));
    }

    @Override
    public ResponseEntity<Object> configureLdpTargetedPeer(LdpTargetedPeerDTO ldpTargetedPeerDTO) {
        Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(ldpTargetedPeerDTO.getDeviceId());
        if (devicesEntityOptional.isPresent()) {
            DevicesEntity devicesEntity = devicesEntityOptional.get();
            NetConfRequestDTO netConfRequestDTO = createNetconfRequest(devicesEntity, createOcnosLDPTargetedPeerNetconfRequest(ldpTargetedPeerDTO, false));
            String result = getConfiguration(netConfRequestDTO).toString();
            int statusCode;
            if (result.contains("error") || result.contains("Error")) {
                commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.LDP_PEER_CONFIG_FAIL_DESC, AppUtils.INTERFACE_CONFIG_FAIL_ALARM_TYPE, devicesEntity.getDeviceId(), result, "400");
                statusCode = 400;
            } else {
                NetConfRequestDTO netConfCommitRequest = createNetconfRequest(devicesEntity, "<rpc>\n  <commit/>\n</rpc>");
                result = getConfiguration(netConfCommitRequest).toString();

                if (result.contains("error") || result.contains("Error")) {
                    statusCode = 400;
                    return ResponseEntity.ok(new BaseResponseDTO(result, statusCode));
                }
                // Update ocnos interface entity
                updateOcnosLdpTargetedPeerEntity(ldpTargetedPeerDTO);

                commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.LDP_PEER_CONFIG_DESC, AppUtils.INTERFACE_CONFIG_ALARM_TYPE, devicesEntity.getDeviceId(), result, "200");
                statusCode = 200;
            }
            return ResponseEntity.ok(new BaseResponseDTO(result, statusCode));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Bad Request: Given device is not found", 400));
    }

    @Override
    public ResponseEntity<Object> deleteLdpTargetedPeer(LdpTargetedPeerDTO ldpTargetedPeerDTO) {
        Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(ldpTargetedPeerDTO.getDeviceId());
        if (devicesEntityOptional.isPresent()) {
            DevicesEntity devicesEntity = devicesEntityOptional.get();
            NetConfRequestDTO netConfRequestDTO = createNetconfRequest(devicesEntity, createOcnosLDPTargetedPeerNetconfRequest(ldpTargetedPeerDTO, true));
            String result = getConfiguration(netConfRequestDTO).toString();
            int statusCode;
            if (result.contains("error") || result.contains("Error")) {
                commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.LDP_TARGETED_PEER_DELETE_DESC, AppUtils.INTERFACE_CONFIG_FAIL_ALARM_TYPE, devicesEntity.getDeviceId(), result, "400");
                statusCode = 400;
            } else {
                NetConfRequestDTO netConfCommitRequest = createNetconfRequest(devicesEntity, "<rpc>\n  <commit/>\n</rpc>");
                result = getConfiguration(netConfCommitRequest).toString();

                if (result.contains("error") || result.contains("Error")) {
                    statusCode = 400;
                    return ResponseEntity.ok(new BaseResponseDTO(result, statusCode));
                }
                // Update ocnos interface entity
                deleteOcnosLdpTargetedPeerEntity(ldpTargetedPeerDTO);

                commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.LDP_TARGETED_PEER_DELETE_DESC, AppUtils.INTERFACE_CONFIG_ALARM_TYPE, devicesEntity.getDeviceId(), result, "200");
                statusCode = 200;
            }
            return ResponseEntity.ok(new BaseResponseDTO(result, statusCode));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Bad Request: Given device is not found", 400));
    }

    @Override
    public ResponseEntity<Object> deleteLdpInterface(LdpInterfaceDTO ldpInterfaceDTO) {
        Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(ldpInterfaceDTO.getDeviceId());
        if (devicesEntityOptional.isPresent()) {
            DevicesEntity devicesEntity = devicesEntityOptional.get();

            NetConfRequestDTO netConfRequestDTO = createNetconfRequest(devicesEntity, createOcnosLdpInterfaceNetconfRequest(ldpInterfaceDTO, true));
            String result = getConfiguration(netConfRequestDTO).toString();
            int statusCode;
            if (result.contains("error") || result.contains("Error")) {
                commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.LDP_PEER_CONFIG_FAIL_DESC, AppUtils.INTERFACE_CONFIG_FAIL_ALARM_TYPE, devicesEntity.getDeviceId(), result, "400");
                statusCode = 400;
            } else {
                NetConfRequestDTO netConfCommitRequest = createNetconfRequest(devicesEntity, "<rpc>\n  <commit/>\n</rpc>");
                result = getConfiguration(netConfCommitRequest).toString();
//                if (result.contains("error") || result.contains("Error")) {
//                    statusCode = 400;
//                    return ResponseEntity.ok(new BaseResponseDTO(result, statusCode));
//                }
                // Update ocnos interface entity
                deleteOcnosLdpInterfaceEntity(ldpInterfaceDTO);

                commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.LDP_INTERFACE_DELETE_DESC, AppUtils.INTERFACE_CONFIG_ALARM_TYPE, devicesEntity.getDeviceId(), result, "200");
                statusCode = 200;
            }
            return ResponseEntity.ok(new BaseResponseDTO(result, statusCode));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Bad Request: Given device is not found", 400));
    }

    @Override
    public ResponseEntity<Object> deleteLdpInstance(LdpInstanceDTO ldpInstanceDTO) {
        Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(ldpInstanceDTO.getDeviceId());
        if (devicesEntityOptional.isPresent()) {
            DevicesEntity devicesEntity = devicesEntityOptional.get();
            NetConfRequestDTO netConfRequestDTO = createNetconfRequest(devicesEntity, createOcnosLdpInstanceNetconfRequest(ldpInstanceDTO, true));
            String result = getConfiguration(netConfRequestDTO).toString();

            int statusCode;
            if (result.contains("error") || result.contains("Error")) {
                commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.LDP_INSTANCE_CONFIG_FAIL_DESC, AppUtils.INTERFACE_CONFIG_FAIL_ALARM_TYPE, devicesEntity.getDeviceId() + " " + ldpInstanceDTO.getLdpInstance(), result, "400");
                statusCode = 400;
            } else {
                NetConfRequestDTO netConfCommitRequest = createNetconfRequest(devicesEntity, "<rpc>\n  <commit/>\n</rpc>");
                result = getConfiguration(netConfCommitRequest).toString();

                if (result.contains("error") || result.contains("Error")) {
                    statusCode = 400;
                    return ResponseEntity.ok(new BaseResponseDTO(result, statusCode));
                }
                // Update ocnos interface entity
                deleteOcnosLdpInstanceEntity(ldpInstanceDTO);

                commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.LDP_INSTANCE_CONFIG_DESC, AppUtils.INTERFACE_CONFIG_ALARM_TYPE, devicesEntity.getDeviceId() + " " + ldpInstanceDTO.getLdpInstance(), result, "200");
                statusCode = 200;
            }
            return ResponseEntity.ok(new BaseResponseDTO(result, statusCode));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Bad Request: Given device is not found", 400));
    }

    private void deleteOcnosLdpInstanceEntity(LdpInstanceDTO ldpInstanceDTO) {
        Optional<OcnosLdpInstanceEntity> ocnosLdpInstanceEntityOptional = ocnosLdpInstanceRepository.findByDeviceId(ldpInstanceDTO.getDeviceId());
        if (ocnosLdpInstanceEntityOptional.isPresent())
            ocnosLdpInstanceRepository.delete(ocnosLdpInstanceEntityOptional.get());
        List<OcnosLdpTargetedPeerEntity> ocnosLdpTargetedPeerEntityList = ocnosLdpTargetedPeerRepository.findByDeviceId(ldpInstanceDTO.getDeviceId());
        ocnosLdpTargetedPeerRepository.deleteAll(ocnosLdpTargetedPeerEntityList);
        List<OcnosLdpInterfaceEntity> ocnosLdpInterfaceEntityList = ocnosLdpInterfaceRepository.findByDeviceId(ldpInstanceDTO.getDeviceId());
        ocnosLdpInterfaceRepository.deleteAll(ocnosLdpInterfaceEntityList);
    }

    private void deleteOcnosLdpInterfaceEntity(LdpInterfaceDTO ldpInterfaceDTO) {
        Optional<OcnosLdpInterfaceEntity> ocnosLdpInterfaceEntityOptional = ocnosLdpInterfaceRepository.findByDeviceIdAndName(ldpInterfaceDTO.getDeviceId(), ldpInterfaceDTO.getName());
        if (ocnosLdpInterfaceEntityOptional.isPresent())
            ocnosLdpInterfaceRepository.delete(ocnosLdpInterfaceEntityOptional.get());
    }

    private void deleteOcnosLdpTargetedPeerEntity(LdpTargetedPeerDTO ldpTargetedPeerDTO) {
        Optional<OcnosLdpTargetedPeerEntity> ocnosLdpTargetedPeerEntityOptional = ocnosLdpTargetedPeerRepository.findByDeviceIdAndTargetAddress(ldpTargetedPeerDTO.getDeviceId(), ldpTargetedPeerDTO.getTargetAddress());
        if (ocnosLdpTargetedPeerEntityOptional.isPresent())
            ocnosLdpTargetedPeerRepository.delete(ocnosLdpTargetedPeerEntityOptional.get());
    }

    private void updateOcnosLdpTargetedPeerEntity(LdpTargetedPeerDTO ldpTargetedPeerDTO) {
        List<OcnosLdpTargetedPeerEntity> ocnosLdpTargetedPeerEntityList = new ArrayList<>();
        for (LdpTargetPeerRequestDTO ldpTargetPeerRequestDTO : ldpTargetedPeerDTO.getPeerList()) {
            Optional<OcnosLdpTargetedPeerEntity> ocnosLdpTargetedPeerEntityOptional = ocnosLdpTargetedPeerRepository.findByDeviceIdAndTargetAddress(ldpTargetedPeerDTO.getDeviceId(), ldpTargetPeerRequestDTO.getTargetAddress());
            OcnosLdpTargetedPeerEntity ocnosLdpTargetedPeerEntity = OcnosLdpTargetedPeerEntity.getOcnosLdpTargetedPeerObj(ocnosLdpTargetedPeerEntityOptional, ldpTargetPeerRequestDTO, ldpTargetedPeerDTO.getDeviceId());
            ocnosLdpTargetedPeerEntityList.add(ocnosLdpTargetedPeerEntity);
        }
        ocnosLdpTargetedPeerRepository.saveAll(ocnosLdpTargetedPeerEntityList);
    }

    private String createOcnosLDPTargetedPeerNetconfRequest(LdpTargetedPeerDTO ldpTargetedPeerDTO, boolean isDelete) {
        if (isDelete) {
            return AppUtils.OCNOS_EDIT_RPC_PREFIX + "<ldp xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ldp\">\n <targeted-peers xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ldp\">\n <targeted-peer operation=\"delete\">\n <target-address>" + ldpTargetedPeerDTO.getTargetAddress() + "</target-address>\n </targeted-peer>\n </targeted-peers>\n </ldp>" + AppUtils.EDIT_RPC_SUFFIX;
        }
        String peerRequest = "", configRequest = "";
        for (LdpTargetPeerRequestDTO peer : ldpTargetedPeerDTO.getPeerList()) {
            if (peer.getTargetAddress() != null) {
                peerRequest = "<target-address>" + peer.getTargetAddress() + "</target-address>\n";
            }
            configRequest += "<config xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ldp\">\n" + peerRequest;
            if (peer.getHoldTime() != null) {
                configRequest += "<hello-holdtime>" + peer.getHoldTime() + "</hello-holdtime>\n";
            }
            if (peer.getHelloInterval() != null) {
                configRequest += "<hello-interval>" + peer.getHelloInterval() + "</hello-interval>\n";
            }
            configRequest = "<targeted-peer>\n" + peerRequest + configRequest + "</config>\n</targeted-peer>\n";
        }

        return AppUtils.OCNOS_EDIT_RPC_PREFIX + "<ldp xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ldp\">\n <targeted-peers xmlns=\"http://www.ipinfusion.com/yang/ocnos/ipi-ldp\">\n " + configRequest + "</targeted-peers>\n </ldp>" + AppUtils.EDIT_RPC_SUFFIX;
    }
}