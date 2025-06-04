package com.gsnms.scheduler.service.advance;

import com.gsnms.scheduler.dto.DevicePingStatusDTO;
import com.gsnms.scheduler.entity.advancePacketBroker.AdvancePBDeviceEntity;
import com.gsnms.scheduler.repository.AdvancePBDeviceRepository;
import com.gsnms.scheduler.service.connection.DeviceGetCallConnection;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;
import java.util.stream.StreamSupport;

import static com.gsnms.scheduler.utils.CommonUtils.getPingStatus;
import static com.gsnms.scheduler.utils.CommonUtils.isValidOS;

@Service
public class AdvanceDeviceServiceImpl implements AdvanceDeviceService {

    @Autowired
    private AdvancePBDeviceRepository advancePBDeviceRepository;

    @Autowired
    private DeviceGetCallConnection deviceGetCallConnection;

    private static final Logger LOGGER = LoggerFactory.getLogger(AdvanceDeviceServiceImpl.class);

    public void advancesyncDevices() throws IOException {

        List<AdvancePBDeviceEntity> existingDevices = (List<AdvancePBDeviceEntity>) advancePBDeviceRepository.findAll();
        List<String> deviceIps = existingDevices.stream()
                .map(AdvancePBDeviceEntity::getDeviceId)
                .collect(Collectors.toList());

        Map<String, DevicePingStatusDTO> pingStatusMap = getPingStatus(deviceIps);

        // Thread-safe list
        List<String> devicesToLogin = Collections.synchronizedList(new ArrayList<>());

        existingDevices.forEach(device -> {
            try {
                DevicePingStatusDTO pingStatus = pingStatusMap.get(device.getDeviceId());

                if (pingStatus != null) {
                    String oldStatus = device.getStatus();
                    String newStatus = pingStatus.getStatus();
                    device.setStatus(newStatus);
                    device.setPingTime(pingStatus.getPingDelay());

                    // Log both status changes
                    if ("Not Reachable".equalsIgnoreCase(oldStatus) && "Reachable".equalsIgnoreCase(newStatus)) {
                        LOGGER.info("Device status changed from UNREACHABLE to REACHABLE for device ID: {}", device.getDeviceId());
                        devicesToLogin.add(device.getDeviceId());
                    } else if ("Reachable".equalsIgnoreCase(oldStatus) && "Not Reachable".equalsIgnoreCase(newStatus)) {
                        LOGGER.info("Device status changed from REACHABLE to UNREACHABLE for device ID: {}", device.getDeviceId());
                    }

                } else {
                    // Handle ping failure - mark device as unreachable
                    LOGGER.warn("Ping status not found for device ID: {} - marking as unreachable", device.getDeviceId());
                    String oldStatus = device.getStatus();
                    if (!"Not Reachable".equalsIgnoreCase(oldStatus)) {
                        device.setStatus("Not Reachable");
                        device.setPingTime(null);
                    }
                }
            } catch (Exception e) {
                LOGGER.error("Error processing device {}: {}", device.getDeviceId(), e.getMessage(), e);
                // Continue with next device - don't let one device failure kill the process
            }
        });

        // Save all updated device statuses in a single batch operation
        try {
            // Save all updated device statuses in a single batch operation
            advancePBDeviceRepository.saveAll(existingDevices);
            LOGGER.info("OcteonX Devices Status updated! Total devices updated: {}", existingDevices.size());
        } catch (Exception e) {
            LOGGER.error("Failed to save device status updates: {}", e.getMessage(), e);
            // Don't throw - let the method continue to login attempts
        }

        // Perform login for all devices that became reachable
        devicesToLogin.forEach(deviceId -> {
            try {
                String response = deviceGetCallConnection.getUserLogin(deviceId);
                LOGGER.info("Login completed for device {}: {}", deviceId, response);
            } catch (Exception e) {
                // 🛡️ NEVER LET ONE DEVICE KILL THE WHOLE PROCESS
                LOGGER.error("Login failed for device {} but continuing with others: {}", deviceId, e.getMessage(), e);
            }
        });
    }
}
