package com.gsnms.scheduler.service;

import com.gsnms.scheduler.dto.advancePacketBroker.*;
import com.gsnms.scheduler.entity.advancePacketBroker.AdvancePBDeviceEntity;
import com.gsnms.scheduler.entity.advancePacketBroker.AdvanceSystemInfoEntity;
import com.gsnms.scheduler.entity.advancePacketBroker.NetflowEntity;
import com.gsnms.scheduler.entity.advancePacketBroker.SflowEntity;
import com.gsnms.scheduler.repository.AdvancePBDeviceRepository;
import com.gsnms.scheduler.repository.NetFlowRepository;
import com.gsnms.scheduler.repository.SFlowRepository;
import com.gsnms.scheduler.service.connection.DeviceGetCallConnection;
import org.json.JSONObject;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.HashMap;
import java.util.Iterator;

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
    public void updateDeviceStatistic(String deviceId) {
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

//            Optional<SflowEntity> existingSflowOpt = sFlowRepository.findByDeviceId(deviceId);
//            SflowEntity sflow;
//            if (existingSflowOpt.isPresent()) {
//                sflow = existingSflowOpt.get();
//            } else {
//                sflow = new SflowEntity();
//                sflow.setDeviceId(deviceId);
//            }

            // Fetch and update NetflowStatDTO
            String netflowStat = deviceGetCall.getNetflowStat(deviceId);
            JSONObject netflowStatObj = new JSONObject(netflowStat);
            NetflowStatDTO netflowStatDTO = new NetflowStatDTO(netflowStatObj);
            netflow.setNetflowStat(netflowStatDTO);

            String netflowConfig = deviceGetCall.getNetflowConfig(deviceId);
            JSONObject netflowConfigObj = new JSONObject(netflowConfig);
            NetflowConfigDTO netflowConfigDTO = new NetflowConfigDTO(netflowConfigObj);
            netflow.setNetflowConfig(netflowConfigDTO);

//             String SflowStat = deviceGetCall.getSflowStat(deviceId);
//             JSONObject SflowStatObj = new JSONObject(SflowStat);
//             SflowStatDTO sflowStatDTO = new SflowStatDTO(SflowStatObj);
//            sflow.setSflowStat(sflowStatDTO);

            String sflowConfig = deviceGetCall.getSflowConfig(deviceId);
            JSONObject sflowConfigCObjects = new JSONObject(sflowConfig);
//            for (Map.Entry<String, sflowConfig> entry: columnFilterMap.entrySet()) {
//                String key = entry.getKey();
//                ColumnFilter value = entry.getValue();
//                System.out.println(key);
//                System.out.println(value);
//            }
            //Map<String,Object> jsonconfig = new Map<String, Object>(sflowConfigCObjects) ;
            Map<String, Object> sflowConfigMap = jsonObjectToMap(sflowConfigCObjects);
            getSflowDynamicConfig(sflowConfigMap);



            //JSONObject SflowConfigObj = new JSONObject(sflowConfig);
            //FOR FUTURE USE DONT DELETE
//            String sflowConfigCObj = deviceGetCall.getSflowCObj(deviceId); //FOR FUTURE USE DONT DELETE
//            JSONObject sflowConfigCObjects = new JSONObject(sflowConfigCObj);
//            SflowConfigDTO sflowConfigDTO = new SflowConfigDTO(SflowConfigObj, sflowConfigCObjects, deviceId);
           // SflowConfigDTO sflowConfigDTO = new SflowConfigDTO(SflowConfigObj);
            //sflow.setSflowConfig(sflowConfigDTO);


            // Save the updated entity back to the repository
            netFlowRepository.save(netflow);
            //sFlowRepository.save(sflow);


        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

    private Map<String, Object> jsonObjectToMap(JSONObject jsonObject) {
        Map<String, Object> map = new HashMap<>();
        Iterator<String> keys = jsonObject.keys();

        while (keys.hasNext()) {
            String key = keys.next();
            Object value = jsonObject.get(key);
            map.put(key, value);
        }

        return map;
    }

    private void getSflowDynamicConfig(Map<String, Object> jsonData) {
        SflowEntity sflow = new SflowEntity();

//         Set static fields
        sflow.setDmac((String) jsonData.get("dmac"));
        sflow.setDstIp((String) jsonData.get("dst_ip"));
        sflow.setDstPort((Integer) jsonData.get("dst_port"));
        sflow.setSflowEnable((Integer) jsonData.get("sflow_enable"));
        sflow.setSflowFlowDropEnable((Integer) jsonData.get("sflow_flow_drop_enable"));
        sflow.setSmac((String) jsonData.get("smac"));
        sflow.setSrcIp((String) jsonData.get("src_ip"));
        sflow.setSrcPort((Integer) jsonData.get("src_port"));
        sflow.setVersion((Integer) jsonData.get("version"));

        // Set dynamic fields
        jsonData.forEach((key, value) -> {
//            if (key.startsWith("C") || key.startsWith("X")) {
//                sflow.setDynamicField(key, (String) value);
//            }
            List<String> keys = new ArrayList<>();
            //System.out.println(key + ": " + value);
            if(value.toString().startsWith("/")){
                keys.add(key);
                System.out.println(key + ": " + value);
                sflow.setDynamicField(key, (String) value);
            }


        });

        // Save the entity
       // sFlowRepository.save(sflow);
    }


}
