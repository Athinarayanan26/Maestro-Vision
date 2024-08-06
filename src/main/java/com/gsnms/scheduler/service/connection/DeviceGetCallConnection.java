package com.gsnms.scheduler.service.connection;

import com.gsnms.scheduler.service.AdvancePacketBrokerService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.ArrayList;
import java.util.List;

@Service
public class DeviceGetCallConnection {

    public static final Logger LOGGER = LoggerFactory.getLogger(AdvancePacketBrokerService.class);
    @Autowired
    public RestTemplate restTemplate;

    public String getSystemStatus(String deviceId) {
        try {
            //getUserLogin(device);
            return restTemplate.getForObject("https://" + deviceId + ":2020/rest/v1/system/status", String.class);


        } catch (Exception e) {
            LOGGER.error("Error while getting systemInfo for device: " + deviceId, e);
            return null;
        }
    }


    public String getInterfaceStatus(String deviceId) {

        List<String> interfaceAllStatus = new ArrayList<>();
        try {
            return restTemplate.getForObject("https://" + deviceId + ":2020/rest/v1/interfaces/status", String.class);

        } catch (Exception e) {

            LOGGER.error("Error while getting Interfaces config for device: " + deviceId, e);
            return null;
        }

    }

    public String getInterfaceStat(String deviceId) {

        try {
            return restTemplate.getForObject("https://" + deviceId + ":2020/rest/v1/interfaces/stat", String.class);
        } catch (Exception e) {

            LOGGER.error("Error while getting Interfaces config for device: " + deviceId, e);
            return null;
        }
    }




    public String getSystemInfo(String device) {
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


    public String getUserLogin(String device) {
        try {
            return restTemplate.postForObject("https://" + device + ":2020/rest/v1/login?username=admin&password=passok", null, String.class);
            //return "Success Login";
        } catch (Exception e) {
            LOGGER.error("Error while getting Login into device: " + device, e);

        }

        return device;
    }

    public String getNetflowStat(String device) {
        try {

            return restTemplate.getForObject("https://" + device + ":2020/rest/v1/netflow/stat", String.class);


        } catch (Exception e) {
            LOGGER.error("Error while getting systemInfo for device: " + device, e);
            return null;
        }
    }

    public String getNetflowConfig(String device) {
        try {

            return restTemplate.getForObject("https://" + device + ":2020/rest/v1/netflow/config", String.class);


        } catch (Exception e) {
            LOGGER.error("Error while getting systemInfo for device: " + device, e);
            return null;
        }
    }

    public String getSflowStat(String device) {
        try {

            return restTemplate.getForObject("https://" + device + ":2020/rest/v1/sflow/stat", String.class);


        } catch (Exception e) {
            LOGGER.error("Error while getting systemInfo for device: " + device, e);
            return null;
        }
    }

    public List<String> getSflowStatCObj(String device) {
        List<String> cObjs = new ArrayList<>();
        try {
            for (int i = 1; i <= 2; i++) {
                String c = "C" + i;
                String url = "https://" + device + ":2020/rest/v1/sflow/stat/" + c;

                String cObject = restTemplate.getForObject(url, String.class);
                if (cObject != null && ! cObject.isEmpty()) {
                    cObjs.add(cObject);
                } else {
                    LOGGER.warn("Received empty or null response for " + c);
                }

            }
        } catch (Exception e) {
            LOGGER.error("Error while getting Interfaces config for device: " + device, e);
        }
        LOGGER.info("Total interfaces fetched: " + cObjs.size());
        return cObjs;
    }

    public String invokeREST (String device, String node) {
        try {

            return restTemplate.getForObject("https://" + device + ":2020/rest/v1/" + node, String.class);


        } catch (Exception e) {
            LOGGER.error("Error while getting" + node + " for device: " + device, e);
            return null;
        }
    }

    public String getSflowConfigInterface (String device, String index) {
        try {

            return restTemplate.getForObject("https://" + device + ":2020/rest/v1/sflow/config/" + index, String.class);


        } catch (Exception e) {
            LOGGER.error("Error while getting systemInfo for device: " + device, e);
            return null;
        }
    }

//    public String getSflowCObj(String device) {
//        List<String> cObjs = new ArrayList<>();
//        try {
//            for (int i = 1; i <= 2; i++) {
//                String c = "C" + i;
//                String url = "https://" + device + ":2020/rest/v1/sflow/config/" + c;
//
//                String cObject = restTemplate.getForObject(url, String.class);
//                if (cObject != null && ! cObject.isEmpty()) {
//                    cObjs.add(cObject);
//                } else {
//                    LOGGER.warn("Received empty or null response for " + c);
//                }
//
//            }
//
//        } catch (Exception e) {
//            LOGGER.error("Error while getting Interfaces config for device: " + device, e);
//        }
//        LOGGER.info("Total interfaces fetched: " + cObjs.size());
//        return "cObjs";
//    }

    public String getSflowCObj(String device) {
        try {

            return restTemplate.getForObject("https://" + device + ":2020/rest/v1/sflow/config/C1", String.class);


        } catch (Exception e) {
            LOGGER.error("Error while getting systemInfo for device: " + device, e);
            return null;
        }
    }

}
