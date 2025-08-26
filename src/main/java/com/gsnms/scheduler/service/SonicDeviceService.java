package com.gsnms.scheduler.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.gsnms.scheduler.dto.*;
import com.gsnms.scheduler.entity.*;
import com.gsnms.scheduler.repository.*;
import com.gsnms.scheduler.repository.advancePacketBroker.InterfacesRepository;
import com.gsnms.scheduler.service.alaram.AlarmService;
import com.gsnms.scheduler.utils.AppUtils;
import com.gsnms.scheduler.utils.CommonUtils;
import com.gsnms.scheduler.utils.Constants;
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
import org.springframework.http.HttpMethod;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.io.IOException;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.*;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

@Service
public class SonicDeviceService {

    private static final Logger LOGGER = LoggerFactory.getLogger(SonicDeviceService.class);
    private static String port = "161";
    private static int snmpVersion = SnmpConstants.version2c;
    private static String community = "public";
    @Autowired
    private DeviceRepository deviceRepository;
    @Autowired
    private InterfacesRepository interfacesRepository;
    @Autowired
    private InterfaceEdgeRepository interfaceEdgeRepository;
    @Autowired
    private RestTemplate restTemplate;
    @Autowired
    private DeviceProcessInfoRepository deviceProcessInfoRepository;
    @Autowired
    private RuleRepository ruleRepository;
    @Autowired
    private MapRepository mapRepository;
    @Autowired
    private PortChannelRepository portChannelRepository;
    @Autowired
    private AlarmService alarmService;
    @Autowired
    private UserAlertRepository userAlertRepository;
    @Autowired
    private DeviceLicenseRepository deviceLicenseRepository;

    @Autowired
    private SnmpTrapRepository snmpTrapRepository;
    @Autowired
    private UsersRepository usersRepository;

    @Autowired
    private SnmpCommunityRepository snmpCommunityRepository;

    @Autowired
    private RouteRepository routeRepository;

    @Autowired
    private ImageRepository imageRepository;

    @Autowired
    private InterfaceStatisticsRepository interfaceStatisticsRepository;

    public static SonicSystemInfoDTO convertStringToSonicSystemInfoDTO(String jsonString) {
        ObjectMapper mapper = new ObjectMapper();
        try {
            return mapper.readValue(jsonString, new TypeReference<>() {
            });
        } catch (Exception e) {
            e.printStackTrace();
            return null;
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
                    if (value != null && !value.contains("noSuch") && !value.isBlank()) return value;
                    else return "0";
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


    @Async
    public void updateSonicDevice(DevicesEntity device) {
        try {
            // Initialize all as null
            List<SonicInterfaceResponseDTO> sonicInterfaceDTOList = null;
            List<SonicPortChannelInterfaceList> sonicPortChannelInterfaceListList = null;
            List<SonicLLDPResponseDTO> sonicLLDPResponseDTOList = null;
            PlatformDTO platformDTO = null;
            JSONArray lldpList = null;

            // Fetch data from device
            String interfaceStr = getInterfaceData(device.getDeviceId());
            String lldpStr = getLldpData(device.getDeviceId());
            String platformStr = getPlatformData(device.getDeviceId());
            String versionStr = getVersionData(device.getDeviceId());


            // Parse Interfaces if data exists
            if (interfaceStr != null) {
                JSONObject interfaceObj = interfaceStr.isBlank() ? null : new JSONObject(interfaceStr);
                sonicInterfaceDTOList = interfaceObj == null ? new ArrayList<>() : convertJsonObjToDTOList(interfaceObj);
                sonicPortChannelInterfaceListList = interfaceObj == null ? new ArrayList<>() : convertJsonObjToPortChannelDTOList(interfaceObj);
            }

            // Parse LLDP if data exists
            if (lldpStr != null) { // skip only if null
                boolean isValueChanged = false;
                if (!lldpStr.isBlank() && lldpStr.contains("lldp")) {
                    JSONObject lldpJson = new JSONObject(lldpStr);

                    lldpList = lldpJson.getJSONObject("lldp").getJSONObject("interfaces").getJSONArray("interface");
                    sonicLLDPResponseDTOList = new ArrayList<>();
                    for (int i = 0; i < lldpList.length(); i++) {
                        sonicLLDPResponseDTOList.add(new SonicLLDPResponseDTO(lldpList.getJSONObject(i)));
                    }

                    String systemName = lldpJson.optJSONObject("lldp")
                            .optJSONObject("state")
                            .optString("system-name", "unknown");
                    String systemDescription = lldpJson.optJSONObject("lldp")
                            .optJSONObject("state")
                            .optString("system-description", "unknown");

                    device.setSystemName(systemName);
                    device.setSystemDescription(systemDescription);

                    extractVersionAndModel(systemDescription, device);
                } else {
                    // Empty LLDP data → store empty list
                    sonicLLDPResponseDTOList = new ArrayList<>();
                    device.setLldp(sonicLLDPResponseDTOList);
                    isValueChanged = true;
                }
            }
            // Parse Platform if data exists
            if (platformStr != null) { // skip only if null
                if (!platformStr.isBlank()) {
                    JSONObject platformObj = new JSONObject(platformStr);
                    platformDTO = new PlatformDTO(platformObj);

                    // Handle Thermal Info
                    if (platformDTO.getThermalInfo() != null && !platformDTO.getThermalInfo().isEmpty()) {
                        DevicesEntity finalDevice = device;
                        platformDTO.getThermalInfo().forEach(sonicThermalDTO -> {
                            String result = "Temperature: " + sonicThermalDTO.getTemperature();
                            if (sonicThermalDTO.getWarningStatus().equalsIgnoreCase("true")) {
                                alarmService.captureAlarmEventForWarning(finalDevice.getDeviceId(), sonicThermalDTO.getName(), Constants.THERMAL_DESC, result);
                            } else {
                                alarmService.captureAlarmForNormal(finalDevice.getDeviceId(), sonicThermalDTO.getName(), Constants.THERMAL_DESC_NORMAL, result);
                            }
                        });
                    }

                    // Handle Fan Info
                    if (platformDTO.getFanInfo() != null && !platformDTO.getFanInfo().isEmpty()) {
                        DevicesEntity finalDevice = device;
                        platformDTO.getFanInfo().forEach(fanDTO -> {
                            String result = "Led Status: " + fanDTO.getLedStatus();
                            if ("red".equalsIgnoreCase(fanDTO.getLedStatus())) {
                                alarmService.captureAlarmEventForWarning(finalDevice.getDeviceId(), fanDTO.getName(), Constants.FAN_DESC, result);
                            } else {
                                alarmService.captureAlarmForNormal(finalDevice.getDeviceId(), fanDTO.getName(), Constants.FAN_DESC_NORMAL, result);
                            }
                        });
                    }

                    // Handle PSU Info
                    if (platformDTO.getPsuInfo() != null && !platformDTO.getPsuInfo().isEmpty()) {
                        DevicesEntity finalDevice = device;
                        platformDTO.getPsuInfo().forEach(psudto -> {
                            String result = "Led Status: " + psudto.getLedStatus();
                            if ("red".equalsIgnoreCase(psudto.getLedStatus())) {
                                alarmService.captureAlarmEventForWarning(finalDevice.getDeviceId(), psudto.getName(), Constants.PSU_DESC, result);
                            } else {
                                alarmService.captureAlarmForNormal(finalDevice.getDeviceId(), psudto.getName(), Constants.PSU_DESC_NORMAL, result);
                            }
                        });
                    }
                }
                else {
                    // Empty platform data → store empty PlatformDTO
                    platformDTO = new PlatformDTO();
                }
            }



            // Parse Version if data exists
            if (versionStr != null && !versionStr.isBlank()) {
                JSONObject versionObj = new JSONObject(versionStr);
                if (versionObj.has("syseeprom") && versionObj.has("version_detail")) {
                    String uptime = versionObj.optString("uptime", "");
                    String buildVersion = versionObj.getJSONObject("version_detail").has("build_version") ? versionObj.getJSONObject("version_detail").get("build_version").toString() : null;
                    String hostname = versionObj.getJSONObject("version_detail").has("hostname") ? versionObj.getJSONObject("version_detail").get("hostname").toString() : null;
                    device.setHostname(hostname);
                    platformDTO.setSysVersionInfo(new SonicSystemVersionDTO(versionObj.getJSONObject("syseeprom"), buildVersion, uptime));
                }
            }

            // Determine if DB should be updated
            Boolean isValueChanged = false;

            // Interfaces
            if (sonicInterfaceDTOList != null) {
                if (!sonicInterfaceDTOList.equals(device.getInterfaces())) {
                    device.setInterfaces(sonicInterfaceDTOList);
                    isValueChanged = true;
                }
            }

            // LLDP
            if (sonicLLDPResponseDTOList != null) {
                if (!sonicLLDPResponseDTOList.equals(device.getLldp())) {
                    device.setLldp(sonicLLDPResponseDTOList);
                    isValueChanged = true;
                }
            }

            // Platform/System Info
            if (platformDTO != null) {
                if (!platformDTO.equals(device.getSystemInfo())) {
                    device.setSystemInfo(platformDTO);
                    isValueChanged = true;
                }
            }

            // PortChannel Interfaces
            if (sonicPortChannelInterfaceListList != null) {
                if (!sonicPortChannelInterfaceListList.equals(device.getPortChannelInterfaceList())) {
                    device.setPortChannelInterfaceList(sonicPortChannelInterfaceListList);
                    isValueChanged = true;
                }
            }

            // Save if there is any change
            if (isValueChanged) {
                deviceRepository.findByDeviceId(device.getDeviceId())
                        .ifPresent(dev -> {
                            deviceRepository.save(device);
                            LOGGER.info("Updated device: " + device.getDeviceId());
                        });
            }

            if (sonicLLDPResponseDTOList != null && !sonicLLDPResponseDTOList.equals(device.getLldp())) {
                System.out.println("......Going to UPDATE INTERFACES.....");
            }
            updateInterfaceStat(device);

        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }


    private String getInterfaceData(String deviceId) {
        try {
            return restTemplate.getForObject("https://" + deviceId + ":9898/interfaces", String.class);
        } catch (Exception e) {
            LOGGER.error("Error while getting interfaces for device: " + deviceId, e);
            return null;
        }
    }

    private String getLldpData(String deviceId) {
        try {
            return restTemplate.getForObject("https://" + deviceId + ":9898/lldp", String.class);
        } catch (Exception e) {
            LOGGER.error("Error while getting lldp for device: " + deviceId, e);
            return null;
        }
    }

    private String getPlatformData(String deviceId) {
        try {
            return restTemplate.getForObject("https://" + deviceId + ":9898/platform", String.class);
        } catch (Exception e) {
            LOGGER.error("Error while getting platform for device: " + deviceId, e);
            return null;
        }
    }

    private String getVersionData(String deviceId) {
        try {
            return restTemplate.getForObject("https://" + deviceId + ":9898/version", String.class);
        } catch (Exception e) {
            LOGGER.error("Error while getting version for device: " + deviceId, e);
            return null;
        }
    }

    private List<SonicInterfaceResponseDTO> convertJsonObjToDTOList(JSONObject interfaceObj) {
        JSONArray interfaceArray = new JSONArray();
        if (interfaceObj.has("interfaces")) interfaceArray = new JSONArray(interfaceObj.getJSONArray("interfaces"));
        else interfaceArray = new JSONArray(interfaceObj);
        List<SonicInterfaceResponseDTO> sonicInterfaceResponseDTOList = new ArrayList<>();
        for (int i = 0; i < interfaceArray.length(); i++) {
            sonicInterfaceResponseDTOList.add(new SonicInterfaceResponseDTO(interfaceArray.getJSONObject(i)));
        }
        return sonicInterfaceResponseDTOList;
    }

    private List<SonicPortChannelInterfaceList> convertJsonObjToPortChannelDTOList(JSONObject interfaceObj) {
        JSONArray portChannelArray = new JSONArray();
        List<SonicPortChannelInterfaceList> sonicPortChannelInterfaceList = new ArrayList<>();
        if (interfaceObj.has("portchannel_interfaces"))
            portChannelArray = new JSONArray(interfaceObj.getJSONArray("portchannel_interfaces"));
        for (int i = 0; i < portChannelArray.length(); i++) {
            sonicPortChannelInterfaceList.add(new SonicPortChannelInterfaceList(portChannelArray.getJSONObject(i)));
        }
        return sonicPortChannelInterfaceList;
    }

    private void updateInterfaceStat(DevicesEntity device) {

        List<SonicInterfaceResponseDTO> sonicInterfaceDTOList = new ArrayList<>();
        String interfaceStr = getInterfaceData(device.getDeviceId());

        if (interfaceStr != null && !interfaceStr.isBlank()) {
            //sonicInterfaceDTOList = convertStringToDTOList(interfaceStr);
            JSONObject interfaceObj = new JSONObject(interfaceStr);
            sonicInterfaceDTOList = convertJsonObjToDTOList(interfaceObj);
            //sonicPortChannelInterfaceListList = convertJsonObjToPortChannelDTOList(interfaceObj);
        }

        InterfaceStatisticsEntity stat = new InterfaceStatisticsEntity();
        Instant now = Instant.now(); // Get the current timestamp

        stat.setDeviceId(device.getDeviceId());
        stat.setInterfaces(sonicInterfaceDTOList);
        stat.setTimestamp(now); // Update timestamp when interfaces change

        if (deviceRepository.existsById(device.getDeviceId())) {
            interfaceStatisticsRepository.save(stat);
            LOGGER.info("Interface Statistics (Historical) Saved for Device: " + device.getDeviceId());
        }
        interfaceStatisticsRepository.deleteByTimestampBefore(now.minus(1, ChronoUnit.HOURS)); // Delete older data

    }
    private void updateInterfaces(JSONArray interfaces, DevicesEntity device) {
        List<InterfacesEntity> interfacesList = new ArrayList<>();
        List<InterfaceEdgeEntity> interfaceEdgeList = new ArrayList<>();
        InterfacesEntity interfaceFrom;
        String deviceId = device.getDeviceId();

        Optional<InterfacesEntity> interfacesOptional = interfacesRepository.findByDeviceId(deviceId);
        interfaceFrom = interfacesOptional.orElseGet(InterfacesEntity::new);
        interfaceFrom.setFromLinkName(deviceId);
        interfaceFrom.setOsVersion(device.getOsVersion());
        interfaceFrom.setToLinkName(deviceId);
        interfaceFrom.setDeviceId(deviceId);
        interfaceFrom.setDirection("from");
        interfaceFrom.setHostname(deviceId);
        interfaceFrom.setStatus(Constants.ACTIVE);
        interfaceFrom.setIpAddress(deviceId);
        if (deviceRepository.existsById(device.getDeviceId())) {
            interfaceFrom = interfacesRepository.save(interfaceFrom);
        }

//        interfacesList.add(interfaceFrom);

        List<InterfacesEntity> existingInterfaces = interfacesRepository.findByHostname(deviceId);

        List<InterfaceEdgeEntity> existingInterfaceEdges = interfaceEdgeRepository.findByFrom(interfaceFrom.getArangoId());

        for (int i = 0; i < interfaces.length(); i++) {
            JSONObject interfaceNode = interfaces.getJSONObject(i);
            JSONArray neighbors = interfaceNode.getJSONObject("neighbors").getJSONArray("neighbor");
            for (int j = 0; j < neighbors.length(); j++) {
                InterfaceEdgeEntity interfaceEdge;
                InterfacesEntity interfaceEntity;

                JSONObject state = neighbors.getJSONObject(j).getJSONObject("state");

                if (!state.isEmpty()) {

                    Optional<InterfacesEntity> interfaceOptional = interfacesRepository.findByFromLinkNameAndToLinkNameAndDeviceId(interfaces.getJSONObject(i).getString("name"), state.get("port-description").toString(), state.get("management-address").toString());
                    interfaceEntity = interfaceOptional.orElseGet(InterfacesEntity::new);

                    interfaceEntity.setFromLinkName(interfaces.getJSONObject(i).getString("name"));
                    interfaceEntity.setToLinkName(state.get("port-description").toString());
                    interfaceEntity.setDeviceId(state.get("management-address").toString());
                    interfaceEntity.setDirection("to");
                    interfaceEntity.setHostname(deviceId);
                    interfaceEntity.setStatus(Constants.ACTIVE);
                    interfaceEntity.setOsVersion(device.getOsVersion());
                    interfaceEntity.setIpAddress(deviceId);
                    interfacesList.add(interfaceEntity);

                    Optional<InterfaceEdgeEntity> interfaceEdgeOptional = Optional.empty();
                    if (interfaceFrom.getArangoId() != null && interfaceEntity.getArangoId() != null)
                        interfaceEdgeOptional = interfaceEdgeRepository.findByFromAndTo(interfaceFrom.getArangoId(), interfaceEntity.getArangoId());
                    interfaceEdge = interfaceEdgeOptional.orElseGet(InterfaceEdgeEntity::new);

                    interfaceEdge.setFrom(interfaceFrom);
                    interfaceEdge.setTo(interfaceEntity);
                    interfaceEdge.setStatus(Constants.ACTIVE);
                    interfaceEdgeList.add(interfaceEdge);
                }
            }
        }
        if (!existingInterfaces.isEmpty() && !interfacesList.isEmpty()) {
            //   Set<Interfaces> interfacesSet = new HashSet<>(interfacesList);
            existingInterfaces.removeAll(interfacesList);
            if (!existingInterfaces.isEmpty()) {
                existingInterfaces.forEach(existingInterface -> {
                    if (!existingInterface.getDirection().equalsIgnoreCase("from")) {
                        existingInterface.setStatus(Constants.INACTIVE);
                        interfacesList.add(existingInterface);
                    }
                });
            }
            if (!existingInterfaceEdges.isEmpty()) {
                existingInterfaces.forEach(existingInterface -> {
                    existingInterfaceEdges.forEach(existingInterfaceEdge -> {
                        if (existingInterface.getArangoId().equals(existingInterfaceEdge.getTo().getArangoId())) {
                            existingInterfaceEdge.setStatus(Constants.INACTIVE);
                            interfaceEdgeList.add(existingInterfaceEdge);
                        }
                    });
                });
            }
        }
        if (deviceRepository.existsById(device.getDeviceId())) {
            interfacesRepository.saveAll(interfacesList);
            interfaceEdgeRepository.saveAll(interfaceEdgeList);
            LOGGER.info("Interfaces and interface edges Saved for Device: " + deviceId);
            LOGGER.info(Constants.INTERFACE_SAVED);
        }
    }

    @Async
    public void updateSonicDeviceSystemProcessInfo(DevicesEntity device) {
        try {
            SonicSystemInfoDTO sonicSystemInfoDTO = new SonicSystemInfoDTO();
            PlatformDTO platformDTO = new PlatformDTO();
            Set<CustomOidResponseDTO> customOidResponseDTOList = new HashSet<>();
            SystemProcessDTO systemProcessDTO = new SystemProcessDTO();
            String systemInfoStr = getSystemData(device.getDeviceId());
            String platformStr = getPlatformData(device.getDeviceId());
            String versionStr = getVersionData(device.getDeviceId());
            if (systemInfoStr != null && !systemInfoStr.isBlank()) {
                sonicSystemInfoDTO = convertStringToSonicSystemInfoDTO(systemInfoStr);
            }
            if (sonicSystemInfoDTO.getCpu_info() != null) {
                Optional<UserAlertEntity> userAlertEntity = userAlertRepository.findByDeviceIdAndType(device.getDeviceId(), "cpu");
                Integer value = userAlertEntity.map(alertEntity -> Integer.valueOf(alertEntity.getValue())).orElse(90);
                //    String used = String.valueOf(sonicSystemInfoDTO.getCpu_info().getUsed());
                Double total = Double.valueOf(sonicSystemInfoDTO.getCpu_info().getTotal());
                //String total = String.valueOf(sonicSystemInfoDTO.getCpu_info().getTotal());
                //    String percentage = used / total * 100;
                if (total > value) {
                    alarmService.captureAlarmEventForWarning(device.getDeviceId(), "CPU", Constants.CPU_DESC, String.valueOf(total));
                } else {
                    alarmService.captureAlarmForNormal(device.getDeviceId(), "CPU", Constants.CPU_DESC_NORMAL, String.valueOf(total));
                }
            }
            if (sonicSystemInfoDTO.getMemory_info() != null) {
                Optional<UserAlertEntity> userAlertEntity = userAlertRepository.findByDeviceIdAndType(device.getDeviceId(), "memory");
                Integer value = userAlertEntity.map(alertEntity -> Integer.valueOf(alertEntity.getValue())).orElse(90);
                if (sonicSystemInfoDTO.getMemory_info().getTotal() != null && sonicSystemInfoDTO.getMemory_info().getUsed() != null) {
                    Long used = Long.valueOf(sonicSystemInfoDTO.getMemory_info().getUsed());
                    Long total = Long.valueOf(sonicSystemInfoDTO.getMemory_info().getTotal());
                    Long percentage = used / total * 100;
                    if (percentage > value) {
                        alarmService.captureAlarmEventForWarning(device.getDeviceId(), "MEMORY", Constants.MEMORY_DESC, String.valueOf(percentage));
                    } else {
                        alarmService.captureAlarmForNormal(device.getDeviceId(), "MEMORY", Constants.MEMORY_DESC_NORMAL, String.valueOf(percentage));
                    }
                }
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

            if (platformStr != null && !platformStr.isBlank()) {
                JSONObject platformObj = new JSONObject(platformStr);
                platformDTO = new PlatformDTO(platformObj);
            }

            systemProcessDTO.setFanList(platformDTO.getFanInfo());
            systemProcessDTO.setPsuList(platformDTO.getPsuInfo());
            systemProcessDTO.setThermalList(platformDTO.getThermalInfo());
            systemProcessDTO.setTransceiverList(platformDTO.getTransceiverInfo());

            DeviceProcessEntity deviceProcessEntity = new DeviceProcessEntity();
            Instant instant = Instant.now();
            deviceProcessEntity.setDeviceId(device.getDeviceId());
            deviceProcessEntity.setMemoryInfo(sonicSystemInfoDTO.getMemory_info());
            deviceProcessEntity.setCpuInfo(sonicSystemInfoDTO.getCpu_info());
            deviceProcessEntity.setDeviceProcessInfo(systemProcessDTO);
            deviceProcessEntity.setTimestamp(instant);
            deviceProcessEntity.setCustomOidFieldList(customOidResponseDTOList);

            if (deviceRepository.existsById(device.getDeviceId())) {
                deviceProcessInfoRepository.save(deviceProcessEntity);
                LOGGER.info("Device Process Info Saved for Device: " + device.getDeviceId());
            }
            deviceProcessInfoRepository.deleteByTimestampBefore(instant.minus(1, ChronoUnit.HOURS));
        } catch (Exception e) {
            e.printStackTrace();
            LOGGER.error(e.getMessage());
        }
    }

    private String getSystemData(String deviceId) {
        try {
            return restTemplate.getForObject("https://" + deviceId + ":9898/system", String.class);
        } catch (Exception e) {
            LOGGER.error("Error while getting interfaces for device: " + deviceId, e);
            return null;
        }
    }

    @Async
    public void updateSonicDeviceRuleInfo(String deviceId) {
        try {
            List<MapEntity> mapEntityList = mapRepository.findByDeviceId(deviceId);
            List<String> mapIdList = mapEntityList.stream().map(MapEntity::getMapId).collect(Collectors.toList());
            List<RuleEntity> ruleEntityList = ruleRepository.findByDeviceIdAndMapIdIn(deviceId, mapIdList);
            List<RuleEntity> ruleEntityUpdatedList = new ArrayList<>();
            ruleEntityList.forEach(ruleEntity -> {
                String ruleInfoStr = restTemplate.getForObject("https://" + deviceId + ":9898/maps/" + ruleEntity.getMapId() + "/rules/" + ruleEntity.getRuleId(), String.class);
                JSONObject ruleInfoObj = new JSONObject(ruleInfoStr);
                if (ruleInfoObj != null && ruleInfoObj.has("rules")) {
                    JSONArray ruleArray = ruleInfoObj.getJSONArray("rules");
                    if (!ruleArray.isEmpty()) {
                        JSONObject ruleObj = ruleArray.getJSONObject(0);
                        RuleEntity existingRuleEntity = ruleRepository.findByDeviceIdAndRuleIdAndMapId(deviceId, Long.valueOf(ruleEntity.getRuleId()), ruleEntity.getMapId());
                        if (ruleObj.has("counters") && CommonUtils.isNumeric(ruleObj.get("counters").toString())) {
                            existingRuleEntity.setCounters(Integer.valueOf(ruleObj.get("counters").toString()));
                        }
                        ruleEntityUpdatedList.add(existingRuleEntity);
                    }
                }
            });
            if (deviceRepository.existsById(deviceId)) {
                ruleRepository.saveAll(ruleEntityUpdatedList);
                LOGGER.info("Rule Info Saved for Device: " + deviceId);
            }
        } catch (Exception e) {
            e.printStackTrace();
            LOGGER.error(e.getMessage());
        }
    }


    @Async
    public void updateSonicPacketBrokerInfo(String deviceId) {
        try {
            String mapListStr = restTemplate.getForObject("https://" + deviceId + ":9898/maps", String.class);
            JSONArray mapObj = new JSONArray(mapListStr);
            List<MapEntity> existingMapList = mapRepository.findByDeviceId(deviceId);
            if (mapObj != null && !mapObj.isEmpty()) {
                List<MapResponseDTO> mapResponseDTOList = new ArrayList<>();
                for (int i = 0; i < mapObj.length(); i++) {
                    mapResponseDTOList.add(new MapResponseDTO(mapObj.getJSONObject(i)));
                }
                List<String> mapIdList = mapResponseDTOList.stream().map(MapResponseDTO::getMapId).collect(Collectors.toList());
                List<String> existingMapIdList = existingMapList.stream().map(MapEntity::getMapId).collect(Collectors.toList());

                List<String> deletedMapIdList = existingMapIdList.stream().filter(mapId -> !mapIdList.contains(mapId)).collect(Collectors.toList());
                List<String> newMapIdList = mapIdList.stream().filter(mapId -> !existingMapIdList.contains(mapId)).collect(Collectors.toList());
                List<MapEntity> newMapList = new ArrayList<>();
                mapResponseDTOList.forEach(mapResponseDTO -> {
                    MapEntity mapEntity = new MapEntity();
                    if (newMapIdList.contains(mapResponseDTO.getMapId())) {
                        mapEntity.setDeviceId(deviceId);
                        mapEntity.setMapId(mapResponseDTO.getMapId());
                        mapEntity.setFrom(mapResponseDTO.getFrom());
                        mapEntity.setTo(mapResponseDTO.getTo());
                        mapEntity.setPushVlan(mapResponseDTO.getPushVlan());
                        mapEntity.setIsCLI(true);
                        mapEntity.setDescription(mapResponseDTO.getDescription());
                        newMapList.add(mapEntity);
                    }
                    if (existingMapIdList.contains(mapResponseDTO.getMapId())) {
                        Boolean isUpdate = false;
                        for (MapEntity existingMapEntity : existingMapList) {
                            if (existingMapEntity.getMapId().equals(mapResponseDTO.getMapId())) {
//                                if (existingMapEntity.getFrom() != null && !existingMapEntity.getFrom().equals(mapResponseDTO.getFrom())) {
//                                    existingMapEntity.setFrom(mapResponseDTO.getFrom());
//                                    isUpdate = true;
//                                }
//                                if (existingMapEntity.getTo() != null && !existingMapEntity.getTo().equals(mapResponseDTO.getTo())) {
//                                    existingMapEntity.setTo(mapResponseDTO.getTo());
//                                    isUpdate = true;
//                                }
//                                if (existingMapEntity.getPushVlan() != null && !existingMapEntity.getPushVlan().equals(mapResponseDTO.getPushVlan())) {
//                                    existingMapEntity.setPushVlan(mapResponseDTO.getPushVlan());
//                                    isUpdate = true;
//                                }
//                                if (isUpdate)
                                existingMapEntity.setFrom(mapResponseDTO.getFrom());
                                existingMapEntity.setTo(mapResponseDTO.getTo());
                                existingMapEntity.setPushVlan(mapResponseDTO.getPushVlan());
                                existingMapEntity.setDescription(mapResponseDTO.getDescription());
                                newMapList.add(existingMapEntity);
                            }
                        }
                    }
                });
                if (!newMapList.isEmpty()) {
                    if (deviceRepository.existsById(deviceId)) {
                        mapRepository.saveAll(newMapList);
                    }
                }

                //Deleting the maps which are not present in CLI
                if (!deletedMapIdList.isEmpty()) {
                    List<MapEntity> deletedMapList = new ArrayList<>();
                    existingMapList.forEach(mapEntity -> {
                        if (deletedMapIdList.contains(mapEntity.getMapId())) deletedMapList.add(mapEntity);
                    });
                    mapRepository.deleteAll(deletedMapList);
                }
            }
            if (mapObj.isEmpty()) {
                mapRepository.deleteAll(existingMapList);
            }
            updateRuleEntity(deviceId);
        } catch (Exception e) {
            e.printStackTrace();
            LOGGER.error(e.getMessage());
        }
    }

    private void updateRuleEntity(String deviceId) {
        List<RuleEntity> ruleEntityList = new ArrayList<>();
        List<MapEntity> existingMapList = mapRepository.findByDeviceId(deviceId);
        List<String> existingMapIdList = existingMapList.stream().map(MapEntity::getMapId).collect(Collectors.toList());

        List<Long> cliRuleIdList = new ArrayList<>();
        for (String mapId : existingMapIdList) {
            List<RuleEntity> existingRuleList = ruleRepository.findByDeviceIdAndMapId(deviceId, mapId);
            List<Long> existingRuleIdList = existingRuleList.stream().map(RuleEntity::getRuleId).collect(Collectors.toList());

            String ruleListStr = restTemplate.getForObject("https://" + deviceId + ":9898/maps/" + mapId + "/rules", String.class);
            JSONArray ruleArray = new JSONObject(ruleListStr).getJSONArray("rules");
            // RuleResponseDTO.getListFromJSONArray(ruleArray);
            for (int i = 0; i < ruleArray.length(); i++) {
                Long ruleId = Long.valueOf(ruleArray.getJSONObject(i).getString("rule_id"));
                cliRuleIdList.add(ruleId);
                if (!existingRuleIdList.contains(ruleId)) {
                    RuleEntity ruleEntity = RuleEntity.getRuleEntity(deviceId, mapId, ruleArray.getJSONObject(i), ruleId);
                    ruleEntityList.add(ruleEntity);
                } else {
                    RuleEntity ruleEntity = existingRuleList.stream().filter(rule -> rule.getRuleId().equals(ruleId)).findAny().orElse(null);
                    ruleEntityList.add(RuleEntity.updateRuleEntity(ruleEntity, ruleArray.getJSONObject(i)));
                }
            }
            //Deleting the rules which are not present in CLI
            List<Long> deletedRuleIdList = existingRuleIdList.stream().filter(ruleId -> !cliRuleIdList.contains(ruleId)).collect(Collectors.toList());
            if (!deletedRuleIdList.isEmpty()) {
                List<RuleEntity> deletedRuleList = new ArrayList<>();
                existingRuleList.forEach(ruleEntity -> {
                    if (deletedRuleIdList.contains(ruleEntity.getRuleId())) deletedRuleList.add(ruleEntity);
                });
                ruleRepository.deleteAll(deletedRuleList);
            }
        }
        if (deviceRepository.existsById(deviceId)) {
            ruleRepository.saveAll(ruleEntityList);
            LOGGER.info("Sonic Packet Broker Info Saved for Device: " + deviceId);
            //save config
            saveConfig(deviceId);
        }
    }

    public void saveConfig(String deviceId) {
        String url = "https://" + deviceId + ":9898/saveconfig";
        restTemplate.exchange(url, HttpMethod.POST, null, String.class);
    }

    public void updateSonicPacketBrokerPortChannelInfo(String deviceId) {
        try {
            String portChannelList = restTemplate.getForObject("https://" + deviceId + ":9898/channelgroup", String.class);
            JSONArray portChannelObj = new JSONArray(portChannelList);
            if (portChannelObj != null && !portChannelObj.isEmpty()) {
                List<PortChannelDTO> portChannelDTOList = new ArrayList<>();
                for (int i = 0; i < portChannelObj.length(); i++) {
                    portChannelDTOList.add(new PortChannelDTO(portChannelObj.getJSONObject(i)));
                }
                Optional<PortChannelEntity> existingPortChannelOptional = portChannelRepository.findByDeviceId(deviceId);
                List<String> portIdList = portChannelDTOList.stream().map(PortChannelDTO::getName).collect(Collectors.toList());
                List<PortChannelEntity> portChannelEntityList = new ArrayList<>();
                if (!existingPortChannelOptional.isEmpty()) {
                    PortChannelEntity portChannel = existingPortChannelOptional.get();
                    List<String> existingPortList = portChannel.getPortChannelDTOList().stream().map(PortChannelDTO::getName).collect(Collectors.toList());

                    List<String> deletePortChannel = existingPortList.stream().filter(portName -> !portIdList.contains(portName)).collect(Collectors.toList());
                    List<String> newPortChannelList = portIdList.stream().filter(portName -> !existingPortList.contains(portName)).collect(Collectors.toList());
                    for (PortChannelDTO portChannelDTO : portChannelDTOList) {
                        if (newPortChannelList.contains(portChannelDTO.getName())) {
                            PortChannelEntity portChannelEntity = new PortChannelEntity();
                            portChannelEntity.setDeviceId(deviceId);
                            portChannelEntity.setPortChannelDTOList(PortChannelDTO.getPortChannelList(portChannelObj));
                            portChannelEntityList.add(portChannelEntity);
                        }
                    }
                    List<PortChannelDTO> portChannelEntities = new ArrayList<>();
                    if (!deletePortChannel.isEmpty()) {
                        portChannel.getPortChannelDTOList().forEach(portChannelDTO -> {
                            if (deletePortChannel.contains(portChannelDTO.getName())) {
                                portChannelEntities.add(portChannelDTO);
                            }
                        });
                        portChannel.getPortChannelDTOList().removeAll(portChannelEntities);
                    }
                    if (deviceRepository.existsById(deviceId)) {
                        portChannelRepository.save(portChannel);
                    }
                } else {
                    PortChannelEntity portChannelEntity = new PortChannelEntity();
                    portChannelEntity.setDeviceId(deviceId);
                    portChannelEntity.setPortChannelDTOList(PortChannelDTO.getPortChannelList(portChannelObj));
                    portChannelEntityList.add(portChannelEntity);
                }
                if (deviceRepository.existsById(deviceId)) {
                    portChannelRepository.saveAll(portChannelEntityList);
                    LOGGER.info("Sonic Packet Broker Port Channel Info Saved for Device: " + deviceId);
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
            LOGGER.error(e.getMessage());
        }
    }

    @Async
    public void updateSonicSNMPTrapInfo(String deviceId) {
        try {
            String snmpListStr = restTemplate.getForObject("https://" + deviceId + ":9898/snmptrap", String.class);
            JSONArray snmpArray = (snmpListStr != null && !snmpListStr.contains("errval")) ? new JSONArray(snmpListStr) : new JSONArray();
            List<SnmpTrapEntity> existingSnmpTrapList = snmpTrapRepository.findByDeviceId(deviceId);
            if (!snmpArray.isEmpty()) {

                List<SnmpTrapDTO> snmpTrapDTOList = new ArrayList<>();
                snmpArray.forEach(jsonObj -> {
                    JSONObject trapObj = (JSONObject) jsonObj;
                    String version = trapObj.keys().next(); // Get the version key
                    JSONObject trapDetails = trapObj.getJSONObject(version);

                    SnmpTrapDTO snmpTrapDTO = new SnmpTrapDTO();
                    snmpTrapDTO.setVersion(version);
                    snmpTrapDTO.setCommunity(trapDetails.getString("Community"));
                    snmpTrapDTO.setDestIpAddress(trapDetails.getString("DestIp"));
                    snmpTrapDTO.setDestPort(trapDetails.getString("DestPort"));
                    snmpTrapDTO.setVrf(trapDetails.getString("vrf"));

                    snmpTrapDTOList.add(snmpTrapDTO);
                });

                List<String> versionList = snmpTrapDTOList.stream().map(SnmpTrapDTO::getVersion).collect(Collectors.toList());
                List<String> existingVersionList = existingSnmpTrapList.stream().map(SnmpTrapEntity::getVersion).collect(Collectors.toList());

                List<String> deletedVersionList = existingVersionList.stream().filter(versionId -> !versionList.contains(versionId)).collect(Collectors.toList());
                List<String> newVersionIdList = versionList.stream().filter(versionId -> !existingVersionList.contains(versionId)).collect(Collectors.toList());
                List<SnmpTrapEntity> newSNMPTrapEntityList = new ArrayList<>();

                snmpTrapDTOList.forEach(snmpTrapDTO -> {
                    SnmpTrapEntity snmpTrapEntity = new SnmpTrapEntity();
                    if (newVersionIdList.contains(snmpTrapDTO.getVersion())) {
                        snmpTrapEntity.setDeviceId(deviceId);
                        snmpTrapEntity.setVersion(snmpTrapDTO.getVersion());
                        snmpTrapEntity.setDestPort(snmpTrapDTO.getDestPort());
                        snmpTrapEntity.setDestIpAddress(snmpTrapDTO.getDestIpAddress());
                        snmpTrapEntity.setCommunity(snmpTrapDTO.getCommunity());
                        snmpTrapEntity.setVrf(snmpTrapDTO.getVrf());
                        snmpTrapEntity.setIsCli(true);
                        newSNMPTrapEntityList.add(snmpTrapEntity);
                    }
                    if (existingVersionList.contains(snmpTrapDTO.getVersion())) {
                        Boolean isUpdate = false;
                        for (SnmpTrapEntity existingSnmpTrap : existingSnmpTrapList) {
                            if (existingSnmpTrap.getVersion().equals(snmpTrapDTO.getVersion())) {
                                if (!existingSnmpTrap.getDestIpAddress().equals(snmpTrapDTO.getDestIpAddress())) {
                                    existingSnmpTrap.setDestIpAddress(snmpTrapDTO.getDestIpAddress());
                                    isUpdate = true;
                                }
                                if (!existingSnmpTrap.getVrf().equals(snmpTrapDTO.getVrf())) {
                                    existingSnmpTrap.setVrf(snmpTrapDTO.getVrf());
                                    isUpdate = true;
                                }
                                if (!existingSnmpTrap.getDestPort().equals(snmpTrapDTO.getDestPort())) {
                                    existingSnmpTrap.setDestPort(snmpTrapDTO.getDestPort());
                                    isUpdate = true;
                                }
                                if (!existingSnmpTrap.getCommunity().equals(snmpTrapDTO.getCommunity())) {
                                    existingSnmpTrap.setCommunity(snmpTrapDTO.getCommunity());
                                    isUpdate = true;
                                }
                                if (isUpdate) newSNMPTrapEntityList.add(existingSnmpTrap);
                            }
                        }
                    }
                });

                if (!newSNMPTrapEntityList.isEmpty()) {
                    if (deviceRepository.existsById(deviceId)) {
                        snmpTrapRepository.saveAll(newSNMPTrapEntityList);
                        LOGGER.info("SNMP Trap Saved for Device: " + deviceId);
                    }
                }

                // Deleting the traps which are not present in CLI
                if (!deletedVersionList.isEmpty()) {
                    List<SnmpTrapEntity> deletedSNMPTrapList = new ArrayList<>();
                    existingSnmpTrapList.forEach(snmpTrapEntity -> {
                        if (deletedVersionList.contains(snmpTrapEntity.getVersion())) {
                            deletedSNMPTrapList.add(snmpTrapEntity);
                        }
                    });
                    snmpTrapRepository.deleteAll(deletedSNMPTrapList);
                }
            } else {
                snmpTrapRepository.deleteAll(existingSnmpTrapList);
            }
        } catch (Exception e) {
            e.printStackTrace();
            LOGGER.error(e.getMessage());
        }
    }

    public void updateAdminUserDetail(String deviceId) {
        /*try {
            String userListStr = restTemplate.getForObject("http://" + deviceId + ":9898/user", String.class);
            System.out.println("users info from device "+ userListStr);
            if (userListStr != null && !userListStr.contains("errval")) {
                JSONArray userArray = new JSONArray(userListStr);
                List<UserResponseDTO> userResponseDTOList = new ArrayList<>();

                for (int i = 0; i < userArray.length(); i++) {
                    userResponseDTOList.add(new UserResponseDTO(userArray.getJSONObject(i), deviceId));
                }

                List<UsersEntity> userEntityList = (List<UsersEntity>) usersRepository.findAll();

                Map<String, UserResponseDTO> updateUserResponse = userResponseDTOList.stream().collect(Collectors.toMap(UserResponseDTO::getUsername, user -> user));

                // Create new records
                userResponseDTOList.stream().filter(dto -> userEntityList.stream().noneMatch(entity -> entity.getUsername().equals(dto.getUsername()))).map(UsersEntity::new).forEach(userEntityList::add);

                List<UsersEntity> entitiesToDelete = userEntityList.stream()
                        .filter(userEntity ->
                                !updateUserResponse.containsKey(userEntity.getUsername()))
                        .collect(Collectors.toList());

                // Delete records not present in updates
                userEntityList.removeIf(userEntity -> !updateUserResponse.containsKey(userEntity.getUsername()));

                if (!userEntityList.isEmpty())
                    // Save or update all users
                    usersRepository.saveAll(userEntityList);

                // Delete records not present in updates, except for the "admin" record
                entitiesToDelete.removeIf(userEntity -> userEntity.getUsername().equalsIgnoreCase(AppUtils.ADMIN));
                entitiesToDelete.removeIf(userEntity -> userEntity.getIsCli() != null && Boolean.TRUE.equals(userEntity.getIsCli()));
                if (!entitiesToDelete.isEmpty())
                    usersRepository.deleteAll(entitiesToDelete);
            }
        } catch (Exception e) {
            e.printStackTrace();
            LOGGER.error(e.getMessage());
        }*/
        try {
            // Fetch user data from device
            String userListStr = restTemplate.getForObject("https://" + deviceId + ":9898/user", String.class);

            if (userListStr != null && !userListStr.contains("errval")) {
                JSONArray userArray = new JSONArray(userListStr);
                List<UserResponseDTO> fetchedUsers = new ArrayList<>();

                // Parse the JSON response into UserResponseDTO list
                for (int i = 0; i < userArray.length(); i++) {
                    fetchedUsers.add(new UserResponseDTO(userArray.getJSONObject(i), deviceId));
                }

                // Retrieve existing users for this deviceId from the database
                List<UsersEntity> existingUsers = usersRepository.findByDeviceId(deviceId);

                // Convert both lists to maps for quick lookup by username
                Map<String, UsersEntity> existingUserMap = existingUsers.stream()
                        .collect(Collectors.toMap(UsersEntity::getUsername, user -> user));
                Map<String, UserResponseDTO> fetchedUserMap = fetchedUsers.stream()
                        .collect(Collectors.toMap(UserResponseDTO::getUsername, dto -> dto));

                // Prepare lists for adding, updating, and deleting
                List<UsersEntity> usersToSave = new ArrayList<>();
                List<UsersEntity> usersToDelete = new ArrayList<>(existingUsers);

                // Process each fetched user
                for (UserResponseDTO fetchedUser : fetchedUsers) {
                    UsersEntity existingUser = existingUserMap.get(fetchedUser.getUsername());
                    if (existingUser == null) {
                        // New user, add to usersToSave
                        usersToSave.add(new UsersEntity(fetchedUser));
                    } else {
                        // Existing user, update fields if needed and add to usersToSave
                        existingUser.updateFromDTO(fetchedUser);
                        usersToSave.add(existingUser);
                    }
                    // Remove processed user from usersToDelete, as they are up-to-date
                    usersToDelete.removeIf(user -> user.getUsername().equals(fetchedUser.getUsername()) && user.getDeviceId().equals(deviceId));
                }

                // Exclude "admin" and CLI users from deletion
                usersToDelete.removeIf(user -> user.getUsername().equalsIgnoreCase(AppUtils.ADMIN));
                usersToDelete.removeIf(user -> user.getIsCli() != null && Boolean.TRUE.equals(user.getIsCli()));

                // Save new and updated users, and delete obsolete users
                if (!usersToSave.isEmpty()) {
                    if (deviceRepository.existsById(deviceId)) {
                        usersRepository.saveAll(usersToSave);
                        LOGGER.info("User Details Saved for Device: " + deviceId);
                    }
                }
                if (!usersToDelete.isEmpty()) {
                    usersRepository.deleteAll(usersToDelete);
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
            LOGGER.error(e.getMessage());
        }
    }

    @Async
    public void updateSNMPCommunity(String deviceId) {
        try {
            String snmpListStr = restTemplate.getForObject("https://" + deviceId + ":9898/snmpcommunity", String.class);
            if (snmpListStr != null && !snmpListStr.contains("errval")) {
                JSONArray snmpArray = new JSONArray(snmpListStr);
                List<SnmpCommunityResponseDTO> snmpCommunityResponseDTOList = new ArrayList<>();
                for (int i = 0; i < snmpArray.length(); i++) {
                    snmpCommunityResponseDTOList.add(new SnmpCommunityResponseDTO(snmpArray.getJSONObject(i), deviceId));
                }
                List<SnmpCommunityEntity> snmpCommunityEntityList = snmpCommunityRepository.findByDeviceId(deviceId);
                Map<String, SnmpCommunityResponseDTO> updateSnmpResponse = snmpCommunityResponseDTOList.stream().collect(Collectors.toMap(SnmpCommunityResponseDTO::getCommunity, snmpCommunity -> snmpCommunity));

                // Create new records
                snmpCommunityResponseDTOList.stream().filter(dto -> snmpCommunityEntityList.stream().noneMatch(entity -> entity.getCommunity().equals(dto.getCommunity()))).map(SnmpCommunityEntity::new).forEach(snmpCommunityEntityList::add);

                List<SnmpCommunityEntity> entitiesToDelete = snmpCommunityEntityList.stream()
                        .filter(snmpCommunityEntity ->
                                !updateSnmpResponse.containsKey(snmpCommunityEntity.getCommunity()))
                        .collect(Collectors.toList());

                // Delete records not present in updates
                snmpCommunityEntityList.removeIf(snmpCommunityEntity -> !updateSnmpResponse.containsKey(snmpCommunityEntity.getCommunity()));

                if (!snmpCommunityEntityList.isEmpty()) {
                    // Save or update all snmp community
                    if (deviceRepository.existsById(deviceId)) {
                        snmpCommunityRepository.saveAll(snmpCommunityEntityList);
                        LOGGER.info("SNMP Community Saved for Device: " + deviceId);
                    }
                }

                if (!entitiesToDelete.isEmpty())
                    // delete snmp community
                    snmpCommunityRepository.deleteAll(entitiesToDelete);
            }
        } catch (Exception e) {
            e.printStackTrace();
            LOGGER.error(e.getMessage());
        }
    }

    @Async
    public void updateSonicRoute(String deviceId) {
        try {
            String routeListStr = restTemplate.getForObject("https://" + deviceId + ":9898/set_route", String.class);
            if (routeListStr != null && !routeListStr.contains("errval") && new JSONObject(routeListStr).has("route_ip")) {
                JSONArray routeArray = new JSONObject(routeListStr).getJSONArray("route_ip");
                List<String> routeResponseList = new ArrayList<>();
                for (int i = 0; i < routeArray.length(); i++) {
                    routeResponseList.add(routeArray.getString(i));
                }
                List<RouteEntity> existingRouteEntityList = routeRepository.findByDeviceId(deviceId);
                List<String> existingRouteList = existingRouteEntityList.stream().map(RouteEntity::getRouteIpAddress).collect(Collectors.toList());

                List<String> deletedRouteList = existingRouteList.stream().filter(route -> !routeResponseList.contains(route)).collect(Collectors.toList());
                List<String> newRouteList = routeResponseList.stream().filter(route -> !existingRouteList.contains(route)).collect(Collectors.toList());
                List<RouteEntity> routeEntityList = new ArrayList<>();
                routeResponseList.forEach(route -> {
                    RouteEntity routeEntity = new RouteEntity();
                    if (newRouteList.contains(route)) {
                        routeEntity.setDeviceId(deviceId);
                        routeEntity.setRouteIpAddress(route);
                        routeEntityList.add(routeEntity);
                    }
                });
                if (!routeEntityList.isEmpty()) {
                    if (deviceRepository.existsById(deviceId)) {
                        routeRepository.saveAll(routeEntityList);
                        LOGGER.info("Sonic Route Saved for Device: " + deviceId);
                    }
                }

                //Deleting the maps which are not present in CLI
                if (!deletedRouteList.isEmpty()) {
                    List<RouteEntity> newDeletedRouteList = new ArrayList<>();
                    existingRouteEntityList.forEach(route -> {
                        if (deletedRouteList.contains(route.getRouteIpAddress()))
                            newDeletedRouteList.add(route);
                    });
                    routeRepository.deleteAll(newDeletedRouteList);
                }

                if (routeArray.isEmpty()) {
                    routeRepository.deleteAll(existingRouteEntityList);
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
            LOGGER.error(e.getMessage());
        }
    }

    @Async
    public void updateSonicImageInfo(String deviceId) {
        try {
            String imageStr = restTemplate.getForObject("https://" + deviceId + ":9898/boot_image_list", String.class);
            JSONObject imageObj = new JSONObject(imageStr);
            if (imageObj != null) {
                Optional<ImageEntity> imageEntityOptional = imageRepository.findByDeviceId(deviceId);
                ImageEntity imageEntity = ImageEntity.getImageObj(imageEntityOptional, imageObj, deviceId);
                if (deviceRepository.existsById(deviceId)) {
                    imageRepository.save(imageEntity);
                    LOGGER.info("Sonic Image Info saved for Device: " + deviceId);
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
            LOGGER.error(e.getMessage());
        }
    }
    private void extractVersionAndModel(String description, DevicesEntity device) {
        if (description != null && !description.isEmpty()) {
            // If the description contains SONiC, extract SONiC version and model
            if (description.contains("SONiC")) {
                // Regex for version (SONiC)
                String versionPattern = "SONiC\\.[\\w.-]+";
                // Regex for system model (HwSku)
                String modelPattern = "HwSku:\\s*([\\w.-]+)";

                // Extract version for SONiC
                Pattern versionRegex = Pattern.compile(versionPattern);
                Matcher versionMatcher = versionRegex.matcher(description);
                if (versionMatcher.find()) {
                    device.setVersion(versionMatcher.group());
                } else {
                    device.setVersion("null");
                }

                // Extract system model for SONiC
                Pattern modelRegex = Pattern.compile(modelPattern);
                Matcher modelMatcher = modelRegex.matcher(description);
                if (modelMatcher.find()) {
                    device.setSystemModel(modelMatcher.group(1));
                } else {
                    device.setSystemModel("null");
                }

            } else if (description.contains("Cisco IOS Software")) {
                // Regex for Cisco model
                //String modelPattern = "Cisco IOS Software, ([\\w-]+)";
                // Regex for Cisco version
                String versionPattern = "Version ([\\d.\\(\\)\\w-]+)";

                /* Extract model for Cisco
                Pattern modelRegex = Pattern.compile(modelPattern);
                Matcher modelMatcher = modelRegex.matcher(description);
                if (modelMatcher.find()) {
                    device.setSystemModel(modelMatcher.group(1));
                } else {*/
                    device.setSystemModel("null");
                //}

                // Extract version for Cisco
                Pattern versionRegex = Pattern.compile(versionPattern);
                Matcher versionMatcher = versionRegex.matcher(description);
                if (versionMatcher.find()) {
                    device.setVersion("Cisco IOS Software-V" + versionMatcher.group(1));
                } else {
                    device.setVersion("null");
                }

            } else {
                // If neither SONiC nor Cisco, set to null
                device.setVersion("null");
                device.setSystemModel("null");
            }
        } else {
            // If description is empty or null, set to null
            device.setVersion("null");
            device.setSystemModel("null");
        }
    }
}