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
        } catch (Exception e) {
            LOGGER.error("Error while getting Login into device: " + device, e);

        }
        return device;
    }

    public JSONObject invokeREST(String device, String node) {
        try {
            String JsonString = restTemplate.getForObject("https://" + device + ":2020/rest/v1/" + node, String.class);
            System.out.println("Fetching data from https://" + device + ":2020/rest/v1/" + node);
            JSONObject Node = new JSONObject(JsonString);
            return Node;
        } catch (Exception e) {
            LOGGER.error("Error while getting " + node + " for device: " + device, e);
            return null;
        }
    }

    public byte[] invokeRESTByte(String device, String node) {
        try {
            // Fetch the response as a byte array
            byte[] responseBytes = restTemplate.getForObject("https://" + device + ":2020/rest/v1/" + node, byte[].class);
            return responseBytes;
        } catch (Exception e) {
            LOGGER.error("Error while getting " + node + " for device: " + device, e);
            return null;
        }
    }


    // REST call method to fetch the config
    public JSONObject invokeRESTnew(String device, String node) {
        try {
            String jsonString = restTemplate.getForObject("https://" + device + ":2020/rest/v1/" + node, String.class);
            if (jsonString == null || jsonString.isEmpty()) {
                return null;
            }
            JSONObject Node = new JSONObject(jsonString);
            return Node;
        } catch (Exception e) {
            LOGGER.error("Error while getting " + node + " for device: " + device, e);
            return null;
        }
    }

    public String invokeRESTRaw(String device, String node) {
        try {
            // Fetch the raw response as a plain String
            String rawText = restTemplate.getForObject("https://" + device + ":2020/rest/v1/" + node, String.class);
            return rawText;
        } catch (Exception e) {
            LOGGER.error("Error while getting raw text from " + node + " for device: " + device, e);
            return null;
        }
    }
}


