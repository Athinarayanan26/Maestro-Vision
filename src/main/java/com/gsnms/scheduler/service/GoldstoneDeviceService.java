package com.gsnms.scheduler.service;

import java.io.IOException;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.*;

import com.gsnms.scheduler.dto.*;
import com.gsnms.scheduler.entity.DeviceProcessEntity;
import com.gsnms.scheduler.repository.DeviceProcessInfoRepository;
import org.json.JSONArray;
import org.json.JSONObject;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.snmp4j.CommunityTarget;
import org.snmp4j.PDU;
import org.snmp4j.Snmp;
import org.snmp4j.TransportMapping;
import org.snmp4j.event.ResponseEvent;
import org.snmp4j.mp.SnmpConstants;
import org.snmp4j.smi.*;
import org.snmp4j.transport.DefaultUdpTransportMapping;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import com.gsnms.scheduler.entity.DevicesEntity;
import com.gsnms.scheduler.entity.InterfaceEdgeEntity;
import com.gsnms.scheduler.entity.InterfacesEntity;
import com.gsnms.scheduler.repository.DeviceRepository;
import com.gsnms.scheduler.repository.InterfaceEdgeRepository;
import com.gsnms.scheduler.repository.InterfacesRepository;
import com.gsnms.scheduler.utils.AppUtils;

import net.juniper.netconf.Device;
import net.juniper.netconf.NetconfException;
import net.juniper.netconf.XML;

@Service
public class GoldstoneDeviceService {

    @Autowired
    private DeviceRepository deviceRepository;

    @Autowired
    private InterfacesRepository interfacesRepository;

    @Autowired
    private InterfaceEdgeRepository interfaceEdgeRepository;

    @Autowired
    private DeviceProcessInfoRepository deviceProcessInfoRepository;

    private static String port = "161";

    private static int snmpVersion = SnmpConstants.version2c;

    private static String community = "public";

    private static final Logger LOGGER = LoggerFactory.getLogger(OcnosDeviceService.class);

    @Async
    public void updateGoldstoneDevice(DevicesEntity device) {
        NetConfRequestDTO netConfInterfaceRequestDTO = createNetconfRequest(device, AppUtils.INTERFACE_GOLDSTONE_CMDTEXT);
        NetConfRequestDTO netConfLldpRequestDTO = createNetconfRequest(device, AppUtils.LLDP_GOLDSTONE_CMDTEXT);
        NetConfRequestDTO netConfPIURequestDTO = createNetconfRequest(device, AppUtils.PIU_CMDTEXT);
        NetConfRequestDTO netConfRequestDTO = createNetconfRequest(device, AppUtils.CHASIS_HARDWARE_CMDTEXT);

        String interfaceStr = getConfiguration(netConfInterfaceRequestDTO).toString();
        String lldpStr = getConfiguration(netConfLldpRequestDTO).toString();
        String piuStr = getConfiguration(netConfPIURequestDTO).toString();
        String sysInfoStr = getConfiguration(netConfRequestDTO).toString();

        JSONObject interfaceObj = org.json.XML.toJSONObject(interfaceStr);
        JSONObject lldpObj = org.json.XML.toJSONObject(lldpStr);
        JSONObject piuObj = org.json.XML.toJSONObject(piuStr);
        JSONObject systemInfo = org.json.XML.toJSONObject(sysInfoStr);
        List<PIUResponseDTO> piuResponseDTOList = new ArrayList<>();

        if (piuObj.has("rpc-reply") && piuObj.getJSONObject("rpc-reply").has("data") && piuObj.getJSONObject("rpc-reply").getJSONObject("data").has("modules")) {
            JSONArray modulesArray = new JSONArray();

            Object modules = piuObj.getJSONObject("rpc-reply").getJSONObject("data").getJSONObject("modules").get("module");

            if (modules instanceof JSONArray) {
                modulesArray = (JSONArray) modules;
            } else {
                modulesArray.put(modules);
            }

            for (int i = 0; i < modulesArray.length(); i++) {
                piuResponseDTOList.add(new PIUResponseDTO(modulesArray.getJSONObject(i)));
            }
        }
        List<LldpDTO> lldpDTOList = new ArrayList<>();

        JSONArray interfaceList = new JSONArray(), lldpArray = new JSONArray(), systemInfoArray = new JSONArray();
        if (interfaceObj.has("rpc-reply") && interfaceObj.getJSONObject("rpc-reply").has("data"))
            interfaceList = interfaceObj.getJSONObject("rpc-reply").getJSONObject("data")
                    .getJSONObject("interfaces").getJSONArray("interface");
        if (lldpObj.has("rpc-reply") && lldpObj.getJSONObject("rpc-reply").get("data") instanceof JSONObject && lldpObj.getJSONObject("rpc-reply").getJSONObject("data").has("lldp")) {
            if (lldpObj.getJSONObject("rpc-reply").getJSONObject("data").getJSONObject("lldp")
                    .has("interfaces")) {
                Object lldpInterfaces = lldpObj.getJSONObject("rpc-reply").getJSONObject("data").getJSONObject("lldp")
                        .getJSONObject("interfaces").get("interface");

                if (lldpInterfaces instanceof JSONArray) {
                    lldpArray = (JSONArray) lldpInterfaces;
                } else {
                    lldpArray.put(lldpInterfaces);
                }

                for (int i = 0; i < lldpArray.length(); i++) {
                    List<LldpStateDTO> state = new ArrayList<>();
                    state.add(new LldpStateDTO(lldpArray.getJSONObject(i)));
                    lldpDTOList.add(new LldpDTO(lldpArray.getJSONObject(i), state));
                }
            }

        }
        if (systemInfo.has("rpc-reply") && systemInfo.getJSONObject("rpc-reply").has("data"))
            systemInfoArray = systemInfo.getJSONObject("rpc-reply").getJSONObject("data").getJSONObject("components").getJSONArray("component");
        List<ThermalListDTO> thermalList = new ArrayList<>();
        List<FanListDTO> fanList = new ArrayList<>();
        List<PsuListDTO> psuList = new ArrayList<>();
        List<PiuListDTO> piuList = new ArrayList<>();
        List<TransceiverListDTO> transceiverList = new ArrayList<>();
        List<SystemListDTO> sysList = new ArrayList<>();

        for (int i = 0; i < systemInfoArray.length(); i++) {
            JSONObject systemInfos = systemInfoArray.getJSONObject(i);
            if (systemInfos.getString("name").startsWith("THERMAL")) {
                List<ThresholdsDTO> thresholds = new ArrayList<>();
                thresholds.add(new ThresholdsDTO(systemInfos));
                List<ThermalStateDTO> state = new ArrayList<>();
                state.add(new ThermalStateDTO(systemInfos, thresholds));
                List<ThermalDTO> thermal = new ArrayList<>();
                thermal.add(new ThermalDTO(state.get(0)));
                thermalList.add(new ThermalListDTO(systemInfos, thermal));
            } else if (systemInfos.getString("name").startsWith("FAN")) {
                List<FanStateDTO> state = new ArrayList<>();
                state.add(new FanStateDTO(systemInfos));
                List<FanDTO> fan = new ArrayList<>();
                fan.add(new FanDTO(state.get(0)));
                fanList.add(new FanListDTO(systemInfos, fan));
            } else if (systemInfos.getString("name").startsWith("PSU")) {
                List<PsuStateDTO> state = new ArrayList<>();
                state.add(new PsuStateDTO(systemInfos));
                List<PsuDTO> psu = new ArrayList<>();
                psu.add(new PsuDTO(state.get(0)));
                psuList.add(new PsuListDTO(systemInfos, psu));
            } else if (systemInfos.getString("name").startsWith("piu")) {
                List<PiuStateDTO> state = new ArrayList<>();
                state.add(new PiuStateDTO(systemInfos));
                List<PiuDTO> piu = new ArrayList<>();
                piu.add(new PiuDTO(state.get(0)));
                piuList.add(new PiuListDTO(systemInfos, piu));
            } else if (systemInfos.getString("name").startsWith("port")) {
                List<TransceiverStateDTO> state = new ArrayList<>();
                state.add(new TransceiverStateDTO(systemInfos));
                List<TransceiverDTO> transceiver = new ArrayList<>();
                transceiver.add(new TransceiverDTO(state.get(0)));
                transceiverList.add(new TransceiverListDTO(systemInfos, transceiver));
            } else if (systemInfos.getString("name").startsWith("SYS")) {
                List<OnieInfoDTO> onieInfo = new ArrayList<>();
                onieInfo.add(new OnieInfoDTO(systemInfos));
                sysList.add(new SystemListDTO(onieInfo.get(0)));
            }
        }
        List<InterfaceDTO> interfaces = new ArrayList<>();

        List<SystemProcessDTO> systemInfoDTOList = new ArrayList<>();

        for (int i = 0; i < interfaceList.length(); i++) {
            JSONObject interfacesObject = interfaceList.getJSONObject(i);
            List<StateDTO> state = new ArrayList<>();
            List<CounterDTO> counters = new ArrayList<>();
            List<EthernetDTO> ethernet = new ArrayList<>();
            ethernet.add(new EthernetDTO(interfacesObject));
            counters.add(new CounterDTO(interfacesObject, ethernet));
            state.add(new StateDTO(interfacesObject, counters));
            interfaces.add(new InterfaceDTO(interfacesObject, state));
        }
        systemInfoDTOList.add(
                SystemProcessDTO.builder()
                        .thermalList(thermalList)
                        .fanList(fanList)
                        .psuList(psuList)
                        .piuList(piuList)
                        .transceiverList(transceiverList)
                        .sysList(sysList)
                        .build()
        );

        Boolean isValueChanged = false;
        if (device.getInterfaces() != null) {
            if (!device.getInterfaces().equals(interfaces)) {
                isValueChanged = true;
                device.setInterfaces(interfaces);
            }
        } else if (!interfaces.isEmpty()) {
            isValueChanged = true;
            device.setInterfaces(interfaces);
        }

        if (device.getLldp() != null) {
            if (!device.getLldp().equals(lldpDTOList)) {
                isValueChanged = true;
                device.setLldp(lldpDTOList);
            }
        } else if (!lldpDTOList.isEmpty()) {
            isValueChanged = true;
            device.setLldp(lldpDTOList);
        }

        if (device.getSystemInfo() != null) {
            if (!device.getSystemInfo().equals(systemInfoDTOList)) {
                isValueChanged = true;
                device.setSystemInfo(systemInfoDTOList);
            }
        } else if (!systemInfoDTOList.isEmpty()) {
            isValueChanged = true;
            device.setSystemInfo(systemInfoDTOList);
        }

        if (device.getPiuResult() != null) {
            if (!device.getPiuResult().equals(piuResponseDTOList)) {
                isValueChanged = true;
                device.setPiuResult(piuResponseDTOList);
            }
        } else if (!piuResponseDTOList.isEmpty()) {
            isValueChanged = true;
            device.setPiuResult(piuResponseDTOList);
        }

        if (isValueChanged)
            deviceRepository.save(device);

        if (!!device.getLldp().equals(lldpDTOList))
            updateInterfaces(lldpArray, device);
        LOGGER.info("Updated device: " + device.getDeviceId());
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

    private Device connectDevice(NetConfRequestDTO request) throws NetconfException {
        return Device.builder().hostName(request.getHost()).userName(request.getUser()).password(request.getPassword())
                .keyBasedAuthentication(false).strictHostKeyChecking(false).build();
    }

    private void updateInterfaces(JSONArray interfaces, DevicesEntity device) {
        List<InterfacesEntity> interfacesList = new ArrayList<>();
        List<InterfaceEdgeEntity> interfaceEdgeList = new ArrayList<>();
        InterfacesEntity interfaceFrom;
        String deviceId = device.getDeviceId();

        Optional<InterfacesEntity> interfacesOptional = interfacesRepository.findByDeviceIdAndDirection(deviceId, "from");
        interfaceFrom = interfacesOptional.orElseGet(InterfacesEntity::new);
        interfaceFrom.setFromLinkName(deviceId);
        interfaceFrom.setToLinkName(deviceId);
        interfaceFrom.setDeviceId(deviceId);
        interfaceFrom.setDirection("from");
        interfaceFrom.setHostname(deviceId);
        interfaceFrom.setStatus("Active");
        interfaceFrom.setOsVersion(device.getOsVersion());
        interfaceFrom.setIpAddress(deviceId);
        interfaceFrom = interfacesRepository.save(interfaceFrom);

//        interfacesList.add(interfaceFrom);

        List<InterfacesEntity> existingInterfaces = interfacesRepository.findByHostnameAndDirection(deviceId, "to");

        List<InterfaceEdgeEntity> existingInterfaceEdges = interfaceEdgeRepository
                .findByFrom(interfaceFrom.getArangoId());

        for (int i = 0; i < interfaces.length(); i++) {
            JSONObject interfaceNode = interfaces.getJSONObject(i);
            JSONArray neighborsArray = new JSONArray();
            Object neighbors = interfaceNode.getJSONObject("neighbors").get("neighbor");
            if (neighbors instanceof JSONArray) {
                neighborsArray = (JSONArray) neighbors;
            } else {
                neighborsArray.put(neighbors);
            }
            for (int j = 0; j < neighborsArray.length(); j++) {
                InterfaceEdgeEntity interfaceEdge;
                InterfacesEntity interfaceEntity;

                JSONObject state = neighborsArray.getJSONObject(j).getJSONObject("state");

                if (!state.isEmpty()) {
                    String managementAddress = state.get("management-address").toString().contains("['") ? state.get("management-address").toString().split("',")[0].replace("['", "") : state.get("management-address").toString();

                    Optional<InterfacesEntity> interfaceOptional = interfacesRepository
                            .findByFromLinkNameAndToLinkNameAndDeviceId(interfaces.getJSONObject(i).getString("name"),
                                    state.get("port-description").toString(),
                                    managementAddress);
                    interfaceEntity = interfaceOptional.orElseGet(InterfacesEntity::new);

                    interfaceEntity.setFromLinkName(interfaces.getJSONObject(i).getString("name"));
                    interfaceEntity.setToLinkName(state.get("port-description").toString());
                    interfaceEntity.setDeviceId(managementAddress);
                    interfaceEntity.setDirection("to");
                    interfaceEntity.setHostname(deviceId);
                    interfaceEntity.setStatus("Active");
                    interfaceEntity.setOsVersion(device.getOsVersion());
                    interfaceEntity.setIpAddress(deviceId);
                    interfacesList.add(interfaceEntity);

                    Optional<InterfaceEdgeEntity> interfaceEdgeOptional = Optional.empty();
                    if (interfaceFrom.getArangoId() != null && interfaceEntity.getArangoId() != null)
                        interfaceEdgeOptional = interfaceEdgeRepository.findByFromAndTo(interfaceFrom.getArangoId(),
                                interfaceEntity.getArangoId());
                    interfaceEdge = interfaceEdgeOptional.orElseGet(InterfaceEdgeEntity::new);

                    interfaceEdge.setFrom(interfaceFrom);
                    interfaceEdge.setTo(interfaceEntity);
                    interfaceEdge.setStatus("Active");
                    interfaceEdgeList.add(interfaceEdge);
                }
            }
        }
        if (!existingInterfaces.isEmpty() && !interfacesList.isEmpty()) {
            // Set<Interfaces> interfacesSet = new HashSet<>(interfacesList);
            existingInterfaces.removeAll(interfacesList);
            existingInterfaces.forEach(existingInterface -> {
                if (!existingInterface.getDirection().equalsIgnoreCase("from")) {
                    existingInterface.setStatus("InActive");
                    interfacesList.add(existingInterface);
                }
            });
            existingInterfaces.forEach(existingInterface -> {
                existingInterfaceEdges.forEach(existingInterfaceEdge -> {
                    if (existingInterface.getArangoId().equals(existingInterfaceEdge.getTo().getArangoId())) {
                        existingInterfaceEdge.setStatus("InActive");
                        interfaceEdgeList.add(existingInterfaceEdge);
                    }
                });
            });
        }
        interfacesRepository.saveAll(interfacesList);
        interfaceEdgeRepository.saveAll(interfaceEdgeList);
        LOGGER.info("Interfaces saved!");
    }

    @Async
    public void updateGoldstoneDeviceSystemProcessInfo(DevicesEntity device) {
        MemoryResponseDTO memoryResponseDTO = new MemoryResponseDTO();
        CPUResponseDTO cpuResponseDTO = new CPUResponseDTO();
        Set<CustomOidResponseDTO> customOidResponseDTOList = new HashSet<>();
        NetConfRequestDTO netconfProcessRequestDTO = createNetconfRequest(device, AppUtils.PROCESS_CMDTEXT);
        NetConfRequestDTO netConfChasisRequestDTO = createNetconfRequest(device, AppUtils.CHASIS_HARDWARE_CMDTEXT);
        NetConfRequestDTO netConfPIURequestDTO = createNetconfRequest(device, AppUtils.PIU_CMDTEXT);

        String processInfoStr = getConfiguration(netconfProcessRequestDTO).toString();
        String sysInfoStr = getConfiguration(netConfChasisRequestDTO).toString();
        String piuStr = getConfiguration(netConfPIURequestDTO).toString();

        JSONObject processInfoObj = org.json.XML.toJSONObject(processInfoStr);
        JSONObject sysInfoObj = org.json.XML.toJSONObject(sysInfoStr);
        JSONObject piuObj = org.json.XML.toJSONObject(piuStr);

        if (processInfoObj.has("rpc-reply") || sysInfoObj.has("rpc-reply") || piuObj.has("rpc-reply")) {
            //   List<Object> thermalList = new ArrayList<>(), fanList = new ArrayList<>(), psuList = new ArrayList<>(), piuList = new ArrayList<>(), transceiverList = new ArrayList<>();
            JSONObject memoryObj = processInfoObj.getJSONObject("rpc-reply").getJSONObject("data").getJSONObject("system").has("memory") ? processInfoObj.getJSONObject("rpc-reply").getJSONObject("data").getJSONObject("system").getJSONObject("memory") : null;
            JSONObject cpuObj = processInfoObj.getJSONObject("rpc-reply").getJSONObject("data").getJSONObject("system").has("cpus") ? processInfoObj.getJSONObject("rpc-reply").getJSONObject("data").getJSONObject("system").getJSONObject("cpus") : null;
            JSONArray componentArray = sysInfoObj.getJSONObject("rpc-reply").getJSONObject("data").getJSONObject("components").has("component") ? sysInfoObj.getJSONObject("rpc-reply").getJSONObject("data").getJSONObject("components").getJSONArray("component") : null;

            if (memoryObj != null)
                memoryResponseDTO = new MemoryResponseDTO(memoryObj.getJSONObject("state").get("total").toString(), memoryObj.getJSONObject("state").get("used").toString());
            if (cpuObj != null) {
                double used = (100.0 - Float.valueOf(cpuObj.getJSONObject("state").get("idle").toString()));
                cpuResponseDTO = new CPUResponseDTO(cpuObj.getJSONObject("state").get("total").toString(), cpuObj.getJSONObject("state").get("idle").toString(), String.valueOf(used), cpuObj.getJSONObject("state").get("uptime").toString());
            }

            JSONArray modulesArray = new JSONArray();
            List<TransponderResponseDTO> transponderResponseDTOList = new ArrayList<>();
            Set<String> customGraphFieldList = device.getCustomGraphFieldList();
            Object modules = piuObj.getJSONObject("rpc-reply").has("data") ? piuObj.getJSONObject("rpc-reply").getJSONObject("data").getJSONObject("modules").get("module") : null;

            if (modules != null) {
                if (modules instanceof JSONArray) {
                    modulesArray = (JSONArray) modules;
                } else {
                    modulesArray.put(modules);
                }
                transponderResponseDTOList.addAll(TransponderResponseDTO.getTransponderList(modulesArray, customGraphFieldList));
            }
            for (int i = 0; i < modulesArray.length(); i++) {
                transponderResponseDTOList.add(new TransponderResponseDTO(modulesArray.getJSONObject(i).getString("name"), modulesArray.getJSONObject(i).getJSONObject("network-interface").getJSONObject("state")));
            }

            if (device.getCustomOidFieldList() != null && !device.getCustomOidFieldList().isEmpty()) {
                device.getCustomOidFieldList().forEach(customOidResponseDTO -> {
                    String value = "";
                    try {
                        value = getOIDValue(device.getDeviceId(), customOidResponseDTO.getOid());
                    } catch (IOException e) {
                        e.printStackTrace();
                    }
                    customOidResponseDTOList.add(new CustomOidResponseDTO(customOidResponseDTO.getName(), customOidResponseDTO.getOid(), value));
                });
            }

            List<ThermalListDTO> thermalList = new ArrayList<>();
            List<FanListDTO> fanList = new ArrayList<>();
            List<PsuListDTO> psuList = new ArrayList<>();
            List<PiuListDTO> piuList = new ArrayList<>();
            List<TransceiverListDTO> transceiverList = new ArrayList<>();
            List<SystemListDTO> sysList = new ArrayList<>();


            for (int i = 0; i < componentArray.length(); i++) {
                JSONObject systemInfos = componentArray.getJSONObject(i);
                if (systemInfos.getString("name").startsWith("THERMAL")) {
                    List<ThresholdsDTO> thresholds = new ArrayList<>();
                    thresholds.add(new ThresholdsDTO(systemInfos));
                    List<ThermalStateDTO> state = new ArrayList<>();
                    state.add(new ThermalStateDTO(systemInfos, thresholds));
                    List<ThermalDTO> thermal = new ArrayList<>();
                    thermal.add(new ThermalDTO(state.get(0)));
                    thermalList.add(new ThermalListDTO(systemInfos, thermal));
                } else if (systemInfos.getString("name").startsWith("FAN")) {
                    List<FanStateDTO> state = new ArrayList<>();
                    state.add(new FanStateDTO(systemInfos));
                    List<FanDTO> fan = new ArrayList<>();
                    fan.add(new FanDTO(state.get(0)));
                    fanList.add(new FanListDTO(systemInfos, fan));
                } else if (systemInfos.getString("name").startsWith("PSU")) {
                    List<PsuStateDTO> state = new ArrayList<>();
                    state.add(new PsuStateDTO(systemInfos));
                    List<PsuDTO> psu = new ArrayList<>();
                    psu.add(new PsuDTO(state.get(0)));
                    psuList.add(new PsuListDTO(systemInfos, psu));
                } else if (systemInfos.getString("name").startsWith("piu")) {
                    List<PiuStateDTO> state = new ArrayList<>();
                    state.add(new PiuStateDTO(systemInfos));
                    List<PiuDTO> piu = new ArrayList<>();
                    piu.add(new PiuDTO(state.get(0)));
                    piuList.add(new PiuListDTO(systemInfos, piu));
                } else if (systemInfos.getString("name").startsWith("port")) {
                    List<TransceiverStateDTO> state = new ArrayList<>();
                    state.add(new TransceiverStateDTO(systemInfos));
                    List<TransceiverDTO> transceiver = new ArrayList<>();
                    transceiver.add(new TransceiverDTO(state.get(0)));
                    transceiverList.add(new TransceiverListDTO(systemInfos, transceiver));
                } else if (systemInfos.getString("name").startsWith("sys")) {
                    List<OnieInfoDTO> onieInfo = new ArrayList<>();
                    onieInfo.add(new OnieInfoDTO(systemInfos));
                    sysList.add(new SystemListDTO(onieInfo.get(0)));
                }
            }
            List<SystemProcessDTO> systemInfoDTOList = new ArrayList<>();
            systemInfoDTOList.add(
                    SystemProcessDTO.builder()
                            .thermalList(thermalList)
                            .fanList(fanList)
                            .psuList(psuList)
                            .piuList(piuList)
                            .transceiverList(transceiverList)
                            .sysList(sysList)
                            .build()
            );

            DeviceProcessEntity deviceProcessEntity = new DeviceProcessEntity();
            Instant instant = Instant.now();
            deviceProcessEntity.setDeviceId(device.getDeviceId());
            deviceProcessEntity.setDeviceProcessInfo(systemInfoDTOList);
            deviceProcessEntity.setMemoryInfo(memoryResponseDTO);
            deviceProcessEntity.setCpuInfo(cpuResponseDTO);
            deviceProcessEntity.setTransponder(transponderResponseDTOList);
            deviceProcessEntity.setTimestamp(instant);
            deviceProcessEntity.setCustomOidFieldList(customOidResponseDTOList);

            deviceProcessInfoRepository.save(deviceProcessEntity);
            deviceProcessInfoRepository.deleteByTimestampBefore(instant.minus(24, ChronoUnit.HOURS));
        }
    }

    private static String getOIDValue(String address, String oid) throws IOException {
        TransportMapping transport = new DefaultUdpTransportMapping();
        transport.listen();
        CommunityTarget comTarget = getCommunityTarget(address);
        PDU pdu = getPDU(oid);
        Snmp snmp = new Snmp(transport);
        ResponseEvent response = snmp.send(pdu, comTarget);
        snmp.close();
        transport.close();
        if (response != null) {
            PDU responsePDU = response.getResponse();
            if (responsePDU != null) {
                int errorStatus = responsePDU.getErrorStatus();
                int errorIndex = responsePDU.getErrorIndex();
                String errorStatusText = responsePDU.getErrorStatusText();
                if (errorStatus == PDU.noError) {
                    String value = responsePDU.getVariableBindings().get(0).getVariable().toString();
                    if (value != null && !value.contains("noSuch") && !value.isBlank())
                        return value;
                    else
                        return "0";
                } else {
                    LOGGER.error("Error: Request Failed");
                    LOGGER.error("Error Status = " + errorStatus);
                    LOGGER.error("Error Index = " + errorIndex);
                    LOGGER.error("Error Status Text = " + errorStatusText);
                    return "0";
                }
            } else {
                LOGGER.error("Error: Response PDU is null");
            }
        } else {
            LOGGER.error("Error: Agent Timeout... ");
        }
        return "0";
    }

    private static CommunityTarget getCommunityTarget(String address) {
        CommunityTarget comTarget = new CommunityTarget();
        comTarget.setCommunity(new OctetString(community));
        comTarget.setVersion(snmpVersion);
        comTarget.setAddress(new UdpAddress(address + "/" + port));
        comTarget.setRetries(2);
        comTarget.setTimeout(1000);
        return comTarget;
    }

    private static PDU getPDU(String oid) {
        PDU pdu = new PDU();
        pdu.setType(PDU.GET);
        pdu.setMaxRepetitions(10);
        pdu.setRequestID(new Integer32(1));
        pdu.add(new VariableBinding(new OID(oid)));
        return pdu;
    }
}
