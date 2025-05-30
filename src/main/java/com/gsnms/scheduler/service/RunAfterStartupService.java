
//package com.gsnms.scheduler.service;
//
//import com.gsnms.scheduler.service.advance.AdvanceDeviceService;
//import com.gsnms.scheduler.service.device.DeviceService;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.boot.context.event.ApplicationReadyEvent;
//import org.springframework.context.event.EventListener;
//import org.springframework.scheduling.annotation.Scheduled;
//import org.springframework.stereotype.Component;
//
//import java.io.IOException;
//
//@Component
//public class RunAfterStartupService {
//
//    @Autowired
//    private ScheduledTaskForDeviceEntity scheduledTaskForDeviceEntity;
//
//    @Autowired
//    private ScheduledTaskForDeviceProcessEntity scheduledTaskForDeviceProcessEntity;
//
//    @Autowired
//    private CronConfig cronConfigForDeviceEntity;
//
//    @Autowired
//    private DeviceService deviceService;
//
//    @Autowired
//    private AdvanceDeviceService advanceDeviceService;
//
//    @Autowired
//    private ScheduledTaskForAclEntity scheduledTaskForAclEntity;
//
//    @EventListener(ApplicationReadyEvent.class)
//    public void runAfterStartup() {
//
//        cronConfigForDeviceEntity.setCronExpression("*/1500 * * * * *");
//        scheduledTaskForDeviceEntity.enableScheduling();
//
//        cronConfigForDeviceEntity.setCronExpression("*/25 * * * *");
//        scheduledTaskForDeviceEntity.enableScheduling();
//
//
////        cronConfigForDeviceEntity.setCronExpression("0 0 */1 * * *");
////        scheduledTaskForDeviceEntity.enableScheduling();
//
//
//        cronConfigForDeviceEntity.setCronExpression("*/3000 * * * * *");
//        scheduledTaskForDeviceProcessEntity.enableScheduling();
//
//        cronConfigForDeviceEntity.setCronExpression("*/1000 * * * * *");
//        scheduledTaskForAclEntity.enableScheduling();
//    }
//
//    @Scheduled(cron = "0 */1 * * * *")
//    public void updateDeviceOSVersions() throws IOException {
//        deviceService.syncDevices();
//    }
//
//    @Scheduled(cron = "0 */1 * * * *")
//    public void updateAdvanceDeviceOSVersions() throws IOException {
//        advanceDeviceService.advancesyncDevices();
//    }
//
//}


package com.gsnms.scheduler.service;

import com.gsnms.scheduler.entity.PollingIntervalEntity;
import com.gsnms.scheduler.repository.PollingIntervalRepository;
import com.gsnms.scheduler.service.advance.AdvanceDeviceService;
import com.gsnms.scheduler.service.device.DeviceService;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.util.Optional;
import java.util.logging.Logger;
import java.util.stream.StreamSupport;

@Component
public class RunAfterStartupService {

    @Autowired
    private ScheduledTaskForDeviceEntity scheduledTaskForDeviceEntity;

    @Autowired
    private ScheduledTaskForDeviceProcessEntity scheduledTaskForDeviceProcessEntity;

    @Autowired
    private ScheduledTaskForAclEntity scheduledTaskForAclEntity;

    @Autowired
    private CronConfig cronConfigForDeviceEntity;

    @Autowired
    private DeviceService deviceService;

    @Autowired
    private AdvanceDeviceService advanceDeviceService;

    @Autowired
    private PollingIntervalRepository pollingIntervalRepository;

    private static final org.slf4j.Logger LOGGER = LoggerFactory.getLogger(ScheduledTaskForDeviceEntity.class);

    @EventListener(ApplicationReadyEvent.class)

    public void runAfterStartup() {
        try {
            // Fetch polling interval from ArangoDB
            Iterable<PollingIntervalEntity> pollingEntities = pollingIntervalRepository.findAll();
            Optional<PollingIntervalEntity> pollingEntityOpt = StreamSupport
                    .stream(pollingEntities.spliterator(), false)
                    .findFirst();

            if (pollingEntityOpt.isPresent()) {
                PollingIntervalEntity pollingEntity = pollingEntityOpt.get();

                // Get integer seconds from DB with defaults
                int devicePollingSeconds = pollingEntity.getDevicePollingInterval() != null
                        ? pollingEntity.getDevicePollingInterval() : 15;
                int deviceProcessSeconds = pollingEntity.getDeviceProcessPollingInterval() != null
                        ? pollingEntity.getDeviceProcessPollingInterval() : 30;

                LOGGER.info("DB Values - Device: " + devicePollingSeconds + "s, Process: " + deviceProcessSeconds + "s");

                // Convert seconds to proper cron expressions
                String deviceCronExpression = convertSecondsToCron(devicePollingSeconds);
                String processCronExpression = convertSecondsToCron(deviceProcessSeconds);

                LOGGER.info("Cron Expressions - Device: " + deviceCronExpression + ", Process: " + processCronExpression);

                // Pass the converted cron expressions
                scheduledTaskForDeviceEntity.enableScheduling(deviceCronExpression);
                scheduledTaskForDeviceProcessEntity.enableScheduling(processCronExpression);

            } else {
                LOGGER.warn("No polling interval found in DB. Using default values.");
                initializeWithDefaults();
            }
        } catch (Exception e) {
            LOGGER.error("Error initializing schedulers: {}", e.getMessage(), e);
            initializeWithDefaults();
        }
    }

    /**
     * Convert seconds to proper cron expression
     * @param seconds - Interval in seconds from database
     * @return Valid cron expression string
     */
    private String convertSecondsToCron(int seconds) {
        if (seconds <= 0) {
            return "0 */1 * * * *";  // Every 1 minute
        }

        if (seconds < 60) {
            // For intervals less than 1 minute, use minimum 1 minute
            return "0 */1 * * * *";  // Every 1 minute
        }

        // Convert seconds to minutes
        int minutes = seconds / 60;
        if (minutes == 0) minutes = 1;  // Minimum 1 minute

        return "0 */" + minutes + " * * * *";  // Every X minutes
    }

    private void initializeWithDefaults() {
        LOGGER.info("Using default scheduling intervals");
        scheduledTaskForDeviceEntity.enableScheduling("0 */1 * * * *");    // Every 1 minute
        scheduledTaskForDeviceProcessEntity.enableScheduling("0 */2 * * * *"); // Every 2 minutes
    }

    @Scheduled(cron = "0 * * * * *")
    public void updateDeviceOSVersions() {
        try {
            deviceService.syncDevices();
        } catch (Exception e) {
            LOGGER.error("Error updating SONIC devices: {}", e.getMessage(), e);
            // Don't re-throw - let scheduler continue
        }
    }

    @Scheduled(cron = "0 * * * * *")
    public void updateAdvanceDeviceOSVersions() {
        try {
            advanceDeviceService.advancesyncDevices();
        } catch (Exception e) {
            LOGGER.error("Error updating OCTEONTX devices: {}", e.getMessage(), e);
            // Don't re-throw - let scheduler continue
        }
    }
}