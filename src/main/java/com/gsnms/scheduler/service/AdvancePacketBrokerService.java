package com.gsnms.scheduler.service;

import com.gsnms.scheduler.dto.advancePacketBroker.*;
import com.gsnms.scheduler.entity.advancePacketBroker.AdvancePBDeviceEntity;
import com.gsnms.scheduler.entity.advancePacketBroker.AdvanceSystemInfoEntity;
import com.gsnms.scheduler.repository.AdvancePBDeviceRepository;
import org.json.JSONObject;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.ArrayList;
import java.util.List;

@Service
public class AdvancePacketBrokerService {

    private static final Logger LOGGER = LoggerFactory.getLogger(AdvancePacketBrokerService.class);
    @Autowired
    private RestTemplate restTemplate;
    @Autowired
    //private DeviceRepository deviceRepository;
    private AdvancePBDeviceRepository advancePBDeviceRepository;

    public void updateAdvancePBSystemInfo(AdvancePBDeviceEntity device) {
        AdvanceSystemInfoEntity advanceSystemInfoEntity = new AdvanceSystemInfoEntity();
        try {
            if (advanceSystemInfoEntity.getBase_mac_address() == null) {
                getUserLogin(device.getDeviceId());
            }

            AdvanceSystemInfoDTO advanceSystemInfoDTO = new AdvanceSystemInfoDTO();
            AdvanceSystemStatusDTO advanceSystemStatusDTO = new AdvanceSystemStatusDTO();
            InterfaceConfigDTO advanceInterfaceDTO = new InterfaceConfigDTO();
            InterfaceStatusDTO interfaceStatusDTO;
            InterfaceStatDTO interfaceStatDTO;

            String systemInfo = getSystemInfo(device.getDeviceId());
            if (systemInfo != null && !systemInfo.isBlank()) {
                JSONObject systemInfoObj = new JSONObject(systemInfo);
                advanceSystemInfoDTO = new AdvanceSystemInfoDTO(systemInfoObj);
            }

            List<String> interfaceConfigs = getInterface(device.getDeviceId());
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

            String systemStatus = getSystemStatus(device.getDeviceId());
            if (systemStatus != null && !systemStatus.isBlank()) {
                JSONObject systemStatusObj = new JSONObject(systemStatus);
                // System.out.println("SystemStatusObj===================" +systemStatusObj);
                advanceSystemStatusDTO = new AdvanceSystemStatusDTO(systemStatusObj);
            }

            String interfaceStatus = getInterfaceStatus(device.getDeviceId());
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

            String interfaceStat = getInterfaceStat(device.getDeviceId());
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
            device.setInterfaceStat(interfaceStat);
            advancePBDeviceRepository.save(device);
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }

    }

    private String getInterfaceStatus(String deviceId) {

        List<String> interfaceAllStatus = new ArrayList<>();
        try {
//            for (int i = 1; i <= 64; i++) {
//                String ig = "IG" + i;
            return restTemplate.getForObject("https://" + deviceId + ":2020/rest/v1/interfaces/status", String.class);


//                if (interfaceStatus != null && !interfaceStatus.isEmpty()) {
//                    interfaceAllStatus.add(interfaceStatus);
//                } else {
//                    LOGGER.warn("Received empty or null response for " + ig);
//                }

//            }
        } catch (Exception e) {

            LOGGER.error("Error while getting Interfaces config for device: " + deviceId, e);
            return null;
        }
//        LOGGER.info("Total interfacesStatus fetched: " + interfaceAllStatus.size());

    }

    private String getInterfaceStat(String deviceId) {

        List<String> interfaceAllStatus = new ArrayList<>();
        try {
            return restTemplate.getForObject("https://" + deviceId + ":2020/rest/v1/interfaces/stat", String.class);
        } catch (Exception e) {

            LOGGER.error("Error while getting Interfaces config for device: " + deviceId, e);
            return null;
        }
    }

    private String getSystemStatus(String deviceId) {
        try {
            //getUserLogin(device);
            return restTemplate.getForObject("https://" + deviceId + ":2020/rest/v1/system/status", String.class);


        } catch (Exception e) {
            LOGGER.error("Error while getting systemInfo for device: " + deviceId, e);
            return null;
        }
    }


    private String getSystemInfo(String device) {
        try {
            //getUserLogin(device);
            return restTemplate.getForObject("https://" + device + ":2020/rest/v1/system/info", String.class);


        } catch (Exception e) {
            LOGGER.error("Error while getting systemInfo for device: " + device, e);
            return null;
        }

    }

    public List<String> getInterface(String device) {
        List<String> interfaceConfigs = new ArrayList<>();
        try {
            for (int i = 1; i <= 64; i++) {
                String ig = "IG" + i;
                String url = "https://" + device + ":2020/rest/v1/interfaces/config/" + ig;

                String interfaceConfig = restTemplate.getForObject(url, String.class);
                if (interfaceConfig != null && !interfaceConfig.isEmpty()) {
                    interfaceConfigs.add(interfaceConfig);
                } else {
                    LOGGER.warn("Received empty or null response for " + ig);
                }

            }
        } catch (Exception e) {
            LOGGER.error("Error while getting Interfaces config for device: " + device, e);
        }
        LOGGER.info("Total interfaces fetched: " + interfaceConfigs.size());
        return interfaceConfigs;
    }


    private String getUserLogin(String device) {
        try {
            return restTemplate.postForObject("https://" + device + ":2020/rest/v1/login?username=admin&password=passok", null, String.class);
            //return "Success Login";
        } catch (Exception e) {
            LOGGER.error("Error while getting Login into device: " + device, e);

        }

        return device;
    }

    public void updateAdvanceRuleInfo(String deviceId) {

    }
}
