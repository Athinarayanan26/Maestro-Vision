package com.gsnms.scheduler.service.connection;

import com.gsnms.scheduler.service.AdvancePacketBrokerService;
import org.json.JSONObject;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class DeviceGetCallConnection {

    public static final Logger LOGGER = LoggerFactory.getLogger(AdvancePacketBrokerService.class);
    @Autowired
    public RestTemplate restTemplate;

    public String getUserLogin(String device) {
        try {
            return restTemplate.postForObject("https://" + device + ":2020/rest/v1/login?username=admin&password=passok", null, String.class);
            //return "Success Login";
        } catch (Exception e) {
            LOGGER.error("Error while getting Login into device: " + device, e);

        }
        return device;
    }

    public JSONObject invokeREST (String device, String node) {
        try {
            String JsonString = restTemplate.getForObject("https://" + device + ":2020/rest/v1/" + node, String.class);
            JSONObject Node = new JSONObject(JsonString);
            return Node;
        } catch (Exception e) {
            LOGGER.error("Error while getting " + node + " for device: " + device, e);
            return null;
        }
    }
}
