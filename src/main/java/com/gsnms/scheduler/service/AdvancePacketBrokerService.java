package com.gsnms.scheduler.service;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.scheduler.dto.advancePacketBroker.*;
import com.gsnms.scheduler.entity.DevicesEntity;
import com.gsnms.scheduler.entity.advancePacketBroker.AdvancePBDeviceEntity;
import com.gsnms.scheduler.entity.advancePacketBroker.AdvanceSystemInfoEntity;
import com.gsnms.scheduler.repository.AdvancePBDeviceRepository;
import com.gsnms.scheduler.repository.DeviceRepository;
import org.json.JSONArray;
import org.json.JSONObject;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

@Service
public class AdvancePacketBrokerService {

    @Autowired
    private RestTemplate restTemplate;

    @Autowired
    //private DeviceRepository deviceRepository;
    private AdvancePBDeviceRepository advancePBDeviceRepository;

    @JsonProperty("IG")
    private InterfaceConfigIGDTO interfaceConfigIGDTO;


    private static final Logger LOGGER = LoggerFactory.getLogger(AdvancePacketBrokerService.class);

    public void updateAdvancePBSystemInfo(AdvancePBDeviceEntity device) {
        AdvanceSystemInfoEntity advanceSystemInfoEntity = new AdvanceSystemInfoEntity();
        try {
            if(advanceSystemInfoEntity.getBase_mac_address()== null){
                getUserLogin(device.getDeviceId());
           }
            //AdvanceSystemInfoDTO advanceSystemInfoDTO =getSystemInfo(device);
            AdvanceSystemInfoDTO advanceSystemInfoDTO = new AdvanceSystemInfoDTO();
            AdvanceSystemStatusDTO advanceSystemStatusDTO = new AdvanceSystemStatusDTO();
            InterfaceConfigIGDTO advanceInterfaceIGDTO = new InterfaceConfigIGDTO();
            InterfaceConfigDTO advanceInterfaceDTO = new InterfaceConfigDTO();


            String systemInfo = getSystemInfo(device.getDeviceId());
            //InterfaceBaseDTO advanceInterfaceDTO = new InterfaceBaseDTO();

            List<String> interfaceConfigs = getInterface(device.getDeviceId());
            System.out.println("===========interface configs==========" + interfaceConfigs);

            // String systemStatus  = getSystemStatus(device.getDeviceId());
            //json
            //dto save
            if (systemInfo != null && !systemInfo.isBlank()) {
                //sonicInterfaceDTOList = convertStringToDTOList(interfaceStr);
                JSONObject systemInfoObj = new JSONObject(systemInfo);
                advanceSystemInfoDTO = new AdvanceSystemInfoDTO(systemInfoObj);
            }

            List<InterfaceConfigDTO> interfaceConfigsList = new ArrayList<>();
            if (interfaceConfigs != null) {
                //JSONObject interfaceObjIG = new JSONObject();
                for (String config : interfaceConfigs) {
                    JSONObject interfaceObj = new JSONObject(config);
                    //System.out.println("===============config data==========" + config);
                    advanceInterfaceDTO = new InterfaceConfigDTO(interfaceObj);
                    interfaceConfigsList.add(advanceInterfaceDTO);
//                        device.setInterface(interfaceConfigsList);
                    System.out.println("==========interfaceObjIG==========" + advanceInterfaceDTO);
                }
                }


            String systemStatus = getSystemStatus(device.getDeviceId());
            if (systemStatus != null && !systemStatus.isBlank()) {
                //sonicInterfaceDTOList = convertStringToDTOList(interfaceStr);
                JSONObject systemStatusObj = new JSONObject(systemStatus);
                System.out.println("SystemStatusObj===================" +systemStatusObj);
                advanceSystemStatusDTO = new AdvanceSystemStatusDTO(systemStatusObj);
            }



//            if (systemStatus != null && !systemStatus.isBlank()){
//                JSONObject systemStatusObj = new JSONObject(systemStatus);
//                advanceSystemStatusDTO = new AdvanceSystemStatusDTO(systemStatusObj);
//            }
            Boolean isValueChanged=false;
//            if (device.getSystemInfo() != null) {
//                if (!device.getSystemInfo().equals(advanceSystemInfoDTO)) {
//                    isValueChanged = true;
//                    device.setSystemInfo(advanceSystemInfoDTO);
//                }
//            } else if (advanceSystemInfoDTO != null) {
//                isValueChanged = true;
//                device.setSystemInfo(advanceSystemInfoDTO);
//            }
            device.setSystemInfo(advanceSystemInfoDTO);
//            device.setInterface(advanceInterfaceIGDTO);
            device.setInterface(interfaceConfigsList);
            device.setSystemStatus(advanceSystemStatusDTO);
            advancePBDeviceRepository.save(device);
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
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

    private List<AdvanceSystemInfoDTO> convertJsonObjToDTOList(JSONObject systemInfoObj) {
        JSONArray systemInfoArray = new JSONArray();
        systemInfoArray = new JSONArray(systemInfoObj);
        List<AdvanceSystemInfoDTO> advanceSystemInfoDTOS = new ArrayList<>();
        for (int i = 0; i < systemInfoArray.length(); i++) {
            advanceSystemInfoDTOS.add(new AdvanceSystemInfoDTO(systemInfoArray.getJSONObject(i)));
        }
        return advanceSystemInfoDTOS;
    }
    private String getSystemInfo(String device) {
        try {
            //getUserLogin(device);
                return restTemplate.getForObject("https://" + device + ":2020/rest/v1/system/info", String.class);


        } catch (Exception e) {
            LOGGER.error("Error while getting systemInfo for device: " + device, e);
            return null;
        }
        //return "Success systeminfo";
    }

    public List<String> getInterface(String device) {
        List<String> interfaceConfigs = new ArrayList<>();
        try {
            for (int i = 1; i <= 64; i++) {
                String ig = "IG" + i;
                String url = "https://" + device + ":2020/rest/v1/interfaces/config/" + ig;
                //try {
                    String interfaceConfig = restTemplate.getForObject(url, String.class);
                    if (interfaceConfig != null && !interfaceConfig.isEmpty()) {
                        interfaceConfigs.add(interfaceConfig);
                    } else {
                        LOGGER.warn("Received empty or null response for " + ig);
                    }
                //} catch (Exception e) {
                  //  LOGGER.error("Error while getting Interfaces config for device: " + device + ", interface: " + ig, e);
                //}
            }
        } catch (Exception e) {
            LOGGER.error("Error while getting Interfaces config for device: " + device, e);
        }
        LOGGER.info("Total interfaces fetched: " + interfaceConfigs.size());
        return interfaceConfigs;
    }


    private String getUserLogin(String device) {
        try {
           return restTemplate.postForObject("https://" + device + ":2020/rest/v1/login?username=admin&password=passok",null, String.class);
        //return "Success Login";
        } catch (Exception e) {
            LOGGER.error("Error while getting Login into device: " + device, e);

        }

        return device;
    }
}
