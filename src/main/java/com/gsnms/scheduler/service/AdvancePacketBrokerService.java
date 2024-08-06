package com.gsnms.scheduler.service;

import com.gsnms.scheduler.dto.advancePacketBroker.*;
import com.gsnms.scheduler.entity.advancePacketBroker.*;
import com.gsnms.scheduler.repository.*;
import com.gsnms.scheduler.service.connection.DeviceGetCallConnection;
import org.json.JSONObject;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;


import java.util.ArrayList;
import java.util.List;
import java.util.Optional;


@Service
public class AdvancePacketBrokerService {

    private static final Logger LOGGER = LoggerFactory.getLogger(AdvancePacketBrokerService.class);
    @Autowired
    private RestTemplate restTemplate;
    @Autowired
    private AdvancePBDeviceRepository advancePBDeviceRepository;

    @Autowired
    private DeviceGetCallConnection deviceGetCall;

    @Autowired
    private NetFlowRepository netFlowRepository;

    @Autowired
    private SFlowRepository sFlowRepository;

    @Autowired
    private FlowRegexRepository flowRegexRepository;

    @Autowired
    private ElagRepository elagRepository;

    @Async
    public void updateAdvanceDevice(AdvancePBDeviceEntity device) {
        AdvanceSystemInfoEntity advanceSystemInfoEntity = new AdvanceSystemInfoEntity();
        try {
            if (advanceSystemInfoEntity.getBase_mac_address() == null) {
                deviceGetCall.getUserLogin(device.getDeviceId());
            }

            AdvanceSystemInfoDTO advanceSystemInfoDTO = new AdvanceSystemInfoDTO();
            AdvanceSystemStatusDTO advanceSystemStatusDTO = new AdvanceSystemStatusDTO();
            InterfaceConfigDTO advanceInterfaceDTO = new InterfaceConfigDTO();
            InterfaceStatusDTO interfaceStatusDTO = new InterfaceStatusDTO();
            InterfaceStatDTO interfaceStatDTO = new InterfaceStatDTO();

            String systemInfo = deviceGetCall.getSystemInfo(device.getDeviceId());
            if (systemInfo != null && !systemInfo.isBlank()) {
                JSONObject systemInfoObj = new JSONObject(systemInfo);
                advanceSystemInfoDTO = new AdvanceSystemInfoDTO(systemInfoObj);
            }

            String systemStatus = deviceGetCall.getSystemStatus(device.getDeviceId());
            if (systemStatus != null && !systemStatus.isBlank()) {
                JSONObject systemStatusObj = new JSONObject(systemStatus);
                // System.out.println("SystemStatusObj===================" +systemStatusObj);
                advanceSystemStatusDTO = new AdvanceSystemStatusDTO(systemStatusObj);
            }

            List<String> interfaceConfigs = deviceGetCall.getInterface(device.getDeviceId());
            //System.out.println("===========interface configs==========" + interfaceConfigs);
            List<InterfaceConfigDTO> interfaceConfigsList = new ArrayList<>();
            if (interfaceConfigs != null) {
                for (String config : interfaceConfigs) {
                    JSONObject interfaceObj = new JSONObject(config);
                    advanceInterfaceDTO = new InterfaceConfigDTO(interfaceObj);
                    interfaceConfigsList.add(advanceInterfaceDTO);
                    //  System.out.println("==========interfaceObjIG==========" + advanceInterfaceDTO);
                }
            }

            String interfaceStatus = deviceGetCall.getInterfaceStatus(device.getDeviceId());
            List<InterfaceStatusDTO> interfaceStatusList = new ArrayList<>();
            if (interfaceStatus != null) {
                JSONObject interfaceStatusObj = new JSONObject(interfaceStatus);
                for (String key : interfaceStatusObj.keySet()) {
                    JSONObject statusObj = interfaceStatusObj.getJSONObject(key);
                    //System.out.println("SystemStatusObj key set===================" +interfaceStatusObj.keySet());
                    interfaceStatusDTO = new InterfaceStatusDTO(statusObj, key);
                    interfaceStatusList.add(interfaceStatusDTO);

                }
            }

            String interfaceStat = deviceGetCall.getInterfaceStat(device.getDeviceId());
            List<InterfaceStatDTO> interfaceStatList = new ArrayList<>();
            if (interfaceStat != null) {
                JSONObject interfaceStatObj = new JSONObject(interfaceStat);
                for (String key : interfaceStatObj.keySet()) {
                    JSONObject statObj = interfaceStatObj.getJSONObject(key);
                    interfaceStatDTO = new InterfaceStatDTO(statObj, key);
                    interfaceStatList.add(interfaceStatDTO);

                }
            }

            device.setSystemInfo(advanceSystemInfoDTO);
            device.setSystemStatus(advanceSystemStatusDTO);
            device.setInterfaceConfig(interfaceConfigsList);
            device.setInterfaceStatus(interfaceStatusList);
            device.setInterfaceStat(interfaceStatList);
            advancePBDeviceRepository.save(device);
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }

    }


    public void updateAdvanceRuleInfo(String deviceId) {

    }

    @Async
    public void updateNetflow(String deviceId) {
        try {
            // Fetch the existing NetflowEntity from the repository by deviceId
            Optional<NetflowEntity> existingNetflowOpt = netFlowRepository.findByDeviceId(deviceId);
            NetflowEntity netflow;
            if (existingNetflowOpt.isPresent()) {
                netflow = existingNetflowOpt.get();
            } else {
                netflow = new NetflowEntity();
                netflow.setDeviceId(deviceId);
            }

            //Netflow
            JSONObject netflowConfigNode = deviceGetCall.invokeREST(deviceId, "netflow/config");
            netflow.setConfig(netflowConfigNode.toMap());
            JSONObject netflowStatNode = deviceGetCall.invokeREST(deviceId, "netflow/stat");
            netflow.setStat(netflowStatNode.toMap());
            netFlowRepository.save(netflow);
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    public void updateFlowRegex(String deviceId) {
        //FlowRegex
        try {
            Optional<FlowRegexEntity> existingFlowRegexOpt = flowRegexRepository.findByDeviceId(deviceId);
            FlowRegexEntity flowRegex;
            if (existingFlowRegexOpt.isPresent()) {
                flowRegex = existingFlowRegexOpt.get();
            } else {
                flowRegex = new FlowRegexEntity();
                flowRegex.setDeviceId(deviceId);
            }

            JSONObject flowRegexConfigNode = deviceGetCall.invokeREST(deviceId, "flow_regex/config");
            flowRegex.setConfig(flowRegexConfigNode.toMap());
            JSONObject flowRegexStatNode = deviceGetCall.invokeREST(deviceId, "flow_regex/stat");
            flowRegex.setStat(flowRegexStatNode.toMap());
            flowRegexRepository.save(flowRegex);
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    public void updateSflow(String deviceId) {
        // Sflow
        try {
            Optional<SflowEntity> existingSflowOpt = sFlowRepository.findByDeviceId(deviceId);
            SflowEntity sflow;
            if (existingSflowOpt.isPresent()) {
                sflow = existingSflowOpt.get();
            } else {
                sflow = new SflowEntity();
                sflow.setDeviceId(deviceId);
            }

            JSONObject sflowConfigObj = deviceGetCall.invokeREST(deviceId, "sflow/config");
            JSONObject sflowConfigNode = sflowConfigObj;

            String substring = "/sflow/config/";
            // Initialize a list to store extracted values
            List<String> extractedValues = new ArrayList<>();

            // Iterate over the keys of the JSONObject
            for (String key : sflowConfigObj.keySet()) {
                // Get the value associated with the key
                if (sflowConfigObj.get(key) instanceof String) {
                    String value = sflowConfigObj.getString(key);

                    // Find the start index of the substring in the value
                    int index = value.indexOf(substring);

                    // Extract the part after the substring
                    if (index != -1) {
                        String extractedValue = value.substring(index + substring.length());
                        extractedValues.add(extractedValue);
                        JSONObject sflowConfigIntf = deviceGetCall.invokeREST(deviceId, "sflow/config/" + extractedValue);
                        merge(sflowConfigNode, sflowConfigIntf);
                    }
                }
            }
            sflow.setConfig(sflowConfigNode.toMap());
            JSONObject sflowStatNode = deviceGetCall.invokeREST(deviceId, "sflow/stat");
            sflow.setStat(sflowStatNode.toMap());

            // Save the updated entity back to the repository
            sFlowRepository.save(sflow);
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    public void updateElag(String deviceId) {
        // Elag
        try {
            Optional<ElagEntity> existingElagOpt = elagRepository.findByDeviceId(deviceId);
            ElagEntity elag;
            if (existingElagOpt.isPresent()) {
                elag = existingElagOpt.get();
            } else {
                elag = new ElagEntity();
                elag.setDeviceId(deviceId);
            }

            JSONObject elagConfigObj = deviceGetCall.invokeREST(deviceId, "elag/config");
            JSONObject elagConfigNode = elagConfigObj;

            String substring = "/elag/config/";
            // Initialize a list to store extracted values
            List<String> extractedValues = new ArrayList<>();

            // Iterate over the keys of the JSONObject
            for (String key : elagConfigObj.keySet()) {
                // Get the value associated with the key
                if (elagConfigObj.get(key) instanceof String) {
                    String value = elagConfigObj.getString(key);

                    // Find the start index of the substring in the value
                    int index = value.indexOf(substring);

                    // Extract the part after the substring
                    if (index != -1) {
                        String extractedValue = value.substring(index + substring.length());
                        extractedValues.add(extractedValue);
                        JSONObject elagConfigIntf = deviceGetCall.invokeREST(deviceId, "elag/config/" + extractedValue);
                        merge(elagConfigNode, elagConfigIntf);
                    }
                }
            }
            elag.setConfig(elagConfigNode.toMap());
            JSONObject elagStatNode = deviceGetCall.invokeREST(deviceId, "elag/stat");
            elag.setStat(elagStatNode.toMap());

            // Save the updated entity back to the repository
            elagRepository.save(elag);
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }


    private static void merge(JSONObject mainObject, JSONObject updateObject) {
        for (String key : updateObject.keySet()) {
            mainObject.put(key, updateObject.get(key));
        }
    }
}
