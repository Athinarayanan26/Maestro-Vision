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

    public static final Logger LOGGER = LoggerFactory.getLogger(DeviceGetCallConnection.class);
    @Autowired
    public RestTemplate restTemplate;

    @Autowired
    private AdvancePBDeviceRepository advancePBDeviceRepository;

    public String getUserLogin(String device) {
        String threadName = Thread.currentThread().getName();

        try {
            Optional<AdvancePBDeviceEntity> devicesEntityOptional = advancePBDeviceRepository.findByDeviceId(device);
            if (devicesEntityOptional.isEmpty()) {
                LOGGER.warn("Device not found: {}", device);
                return "Failed";
            }

            AdvancePBDeviceEntity advanceDeviceEntity = devicesEntityOptional.get();
            String loginUrl = "https://" + device + ":2020/rest/v1/login?username=" +
                    advanceDeviceEntity.getUsername() + "&password=" +
                    advanceDeviceEntity.getPassword();

            String response = restTemplate.postForObject(loginUrl, null, String.class);

            LOGGER.info("Login successful for device {}: {}", device, response);
            return response;

        } catch (org.springframework.web.client.ResourceAccessException e) {
            // Connection timeout, connection refused, etc.
            LOGGER.error("Connection error during login for device {}: {}", device, e.getMessage());
            return "Failed - Connection Error";

        } catch (org.springframework.web.client.HttpClientErrorException e) {
            // 401, 403, 404, etc.
            LOGGER.error("HTTP error during login for device {}: {} - {}", device, e.getStatusCode(), e.getMessage());
            return "Failed - HTTP Error";

        } catch (org.springframework.web.client.HttpServerErrorException e) {
            // 500, 502, 503, etc.
            LOGGER.error("Server error during login for device {}: {} - {}", device, e.getStatusCode(), e.getMessage());
            return "Failed - Server Error";

        } catch (Exception e) {
            // Catch absolutely everything else
            LOGGER.error("Unexpected error during login for device {}: {}", device, e.getClass().getSimpleName() + " - " + e.getMessage(), e);
            return "Failed - Unexpected Error";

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
            } catch (Exception retryException) {
                LOGGER.error("Retry failed for {} on device {}: {}", node, deviceId, retryException.getMessage());
                return new JSONObject();
            }
        } catch (ResourceAccessException e) {
            LOGGER.error("Connection timed out or refused when accessing node '{}' on device '{}'", node, deviceId, e.getMessage());
            return new JSONObject();
        } catch (Exception e) {
            LOGGER.error("Error while getting {} for device {}: {}", node, deviceId, e.getMessage());
            return new JSONObject();
        }
    }

    private JSONObject makeRestCall(String deviceId, String node) {
        try {
            String jsonString = restTemplate.getForObject("https://" + deviceId + ":2020/rest/v1/" + node, String.class);
            if (jsonString == null) {
                LOGGER.warn("Null response from device {} for node {}", deviceId, node);
                return new JSONObject();
            }
            return new JSONObject(jsonString);
        } catch (Exception e) {
            LOGGER.error("REST call failed for {} on device {}: {}", node, deviceId, e.getMessage());
            throw e; // Re-throw so invokeREST can handle it
        }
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


