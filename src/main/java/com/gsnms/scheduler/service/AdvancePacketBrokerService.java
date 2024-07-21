package com.gsnms.scheduler.service;

import com.gsnms.scheduler.dto.advancePacketBroker.AdvanceSystemInfoDTO;
import com.gsnms.scheduler.entity.DevicesEntity;
import com.gsnms.scheduler.entity.advancePacketBroker.AdvancePBDeviceEntity;
import com.gsnms.scheduler.entity.advancePacketBroker.AdvanceSystemInfoEntity;
import com.gsnms.scheduler.repository.AdvancePBDeviceRepository;
import com.gsnms.scheduler.repository.DeviceRepository;
import org.json.JSONArray;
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

    @Autowired
    private RestTemplate restTemplate;

    @Autowired
    //private DeviceRepository deviceRepository;
    private AdvancePBDeviceRepository advancePBDeviceRepository;



    private static final Logger LOGGER = LoggerFactory.getLogger(AdvancePacketBrokerService.class);

    public void updateAdvancePBSystemInfo(AdvancePBDeviceEntity device) {
        AdvanceSystemInfoEntity advanceSystemInfoEntity = new AdvanceSystemInfoEntity();
        try {
            if(advanceSystemInfoEntity.getBase_mac_address()== null){
                getUserLogin(device.getDeviceId());
           }
            //AdvanceSystemInfoDTO advanceSystemInfoDTO =getSystemInfo(device);
            AdvanceSystemInfoDTO advanceSystemInfoDTO = new AdvanceSystemInfoDTO();

            String systemInfo = getSystemInfo(device.getDeviceId());
            //json
            //dto save
            if (systemInfo != null && !systemInfo.isBlank()) {
                //sonicInterfaceDTOList = convertStringToDTOList(interfaceStr);
                JSONObject systemInfoObj = new JSONObject(systemInfo);
                advanceSystemInfoDTO = new AdvanceSystemInfoDTO(systemInfoObj);
            }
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
            advancePBDeviceRepository.save(device);
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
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
