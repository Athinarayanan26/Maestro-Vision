package com.gsnms.scheduler.service.connection;

import com.gsnms.scheduler.entity.advancePacketBroker.AdvancePBDeviceEntity;
import com.gsnms.scheduler.repository.AdvancePBDeviceRepository;
import com.gsnms.scheduler.service.AdvancePacketBrokerService;
import org.json.JSONObject;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.ResourceAccessException;
import org.springframework.web.client.RestTemplate;

import java.util.Optional;


@Service
public class DeviceGetCallConnection {

    public static final Logger LOGGER = LoggerFactory.getLogger(AdvancePacketBrokerService.class);
    @Autowired
    public RestTemplate restTemplate;

    @Autowired
    private AdvancePBDeviceRepository advancePBDeviceRepository;

    public String getUserLogin(String device) {
        try {
            Optional<AdvancePBDeviceEntity> devicesEntityOptional = advancePBDeviceRepository.findByDeviceId(device);
            AdvancePBDeviceEntity advanceDeviceEntity;
            if (devicesEntityOptional.isEmpty()) {
                LOGGER.warn("Device not found: {}", device);
                return "Failed";
            }
            advanceDeviceEntity = devicesEntityOptional.get();
            return restTemplate.postForObject("https://" + device + ":2020/rest/v1/login?username=" +
                    advanceDeviceEntity.getUsername() + "&password=" + advanceDeviceEntity.getPassword(), null,
                    String.class);
        } catch (Exception e) {
            LOGGER.error("Error while getting Login into device: " + device, e);
            return "Failed";
        }
    }

    public JSONObject invokeREST1(String device, String node) {
        try {
            //getUserLogin(device);
            String JsonString = restTemplate.getForObject("https://" + device + ":2020/rest/v1/" + node, String.class);
            System.out.println("JsonString" + JsonString);
            JSONObject Node = new JSONObject(JsonString);
            return Node;
        } catch (Exception e) {
            getUserLogin(device);
            LOGGER.error("Error while getting " + node + " for device: " + device, e);
            return null;
        }
    }

    public JSONObject invokeREST(String deviceId, String node) {
        try {
            return makeRestCall(deviceId, node);
        } catch (HttpClientErrorException.Unauthorized e) {
            LOGGER.warn("Unauthorized access. Attempting to log in and retry...");
            getUserLogin(deviceId);
            try {
                return makeRestCall(deviceId, node);
            } catch (ResourceAccessException resourceAccessException) {
                LOGGER.error("Connection timed out or refused when accessing node '{}' on device '{}'", node, deviceId, resourceAccessException);
            } catch (Exception retryException) {
                LOGGER.error("Retry failed after login for " + node + " on device: " + deviceId, retryException);
            }
        } catch (Exception e) {
            LOGGER.error("Error while getting " + node + " for device: " + deviceId, e);
        }
        return new JSONObject();
    }

    private JSONObject makeRestCall(String deviceId, String node) {
        String jsonString = restTemplate.getForObject("https://" + deviceId + ":2020/rest/v1/" + node, String.class);
        return new JSONObject(jsonString);
    }

    public byte[] invokeRESTByte(String device, String node) {
        try {
            // Fetch the response as a byte array
            //getUserLogin(device);
            byte[] responseBytes = restTemplate.getForObject("https://" + device + ":2020/rest/v1/" + node, byte[].class);
            return responseBytes;
        } catch (Exception e) {
            LOGGER.error("Error while getting " + node + " for device: " + device, e);
            return null;
        }
    }

    public String invokeRESTRaw(String device, String node) {
        try {
            // Fetch the raw response as a plain String
            //getUserLogin(device);
            String rawText = restTemplate.getForObject("https://" + device + ":2020/rest/v1/" + node, String.class);
            return rawText;
        } catch (Exception e) {
            LOGGER.error("Error while getting raw text from " + node + " for device: " + device, e);
            return null;
        }
    }
}


