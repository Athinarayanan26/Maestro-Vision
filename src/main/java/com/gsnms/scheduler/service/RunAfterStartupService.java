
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
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.util.Optional;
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

    @EventListener(ApplicationReadyEvent.class)
    public void runAfterStartup() {
        // Fetch polling interval from ArangoDB
        Iterable<PollingIntervalEntity> pollingEntities = pollingIntervalRepository.findAll();

        // Convert Iterable to Stream and get the first entity
        Optional<PollingIntervalEntity> pollingEntityOpt = StreamSupport.stream(pollingEntities.spliterator(), false).findFirst();

        if (pollingEntityOpt.isPresent()) {
            PollingIntervalEntity pollingEntity = pollingEntityOpt.get();

            // Use polling values from DB, fallback to defaults if null
            int devicePollingInterval = pollingEntity.getDevicePollingInterval() != null ? pollingEntity.getDevicePollingInterval() : 15;
            int deviceProcessPollingInterval = pollingEntity.getDeviceProcessPollingInterval() != null ? pollingEntity.getDeviceProcessPollingInterval() : 30;
            int aclPollingInterval = 1000; // Default, modify if needed

            // Apply values dynamically to cron expressions
            cronConfigForDeviceEntity.setCronExpression("*/" + devicePollingInterval + " * * * * *");
            scheduledTaskForDeviceEntity.enableScheduling();

            cronConfigForDeviceEntity.setCronExpression("*/" + deviceProcessPollingInterval + " * * * * *");
            scheduledTaskForDeviceProcessEntity.enableScheduling();


            cronConfigForDeviceEntity.setCronExpression("*/1000 * * * * *");
            scheduledTaskForAclEntity.enableScheduling();

            System.out.println("Cron expressions updated from DB values: " +
                    "Device: " + devicePollingInterval + "s, " +
                    "Process: " + deviceProcessPollingInterval + "s, " +
                    "ACL: " + aclPollingInterval + "s");
        } else {
            System.out.println("No polling interval found in DB. Using default values.");
        }
    }

    @Scheduled(cron = "0 */1 * * * *")
    public void updateDeviceOSVersions() throws IOException {
        deviceService.syncDevices();
    }

    @Scheduled(cron = "0 */1 * * * *")
    public void updateAdvanceDeviceOSVersions() throws IOException {
        advanceDeviceService.advancesyncDevices();
    }
}


//package com.gsnms.scheduler.service;
//
//import com.gsnms.scheduler.entity.PollingIntervalEntity;
//import com.gsnms.scheduler.repository.PollingIntervalRepository;
//import com.gsnms.scheduler.service.advance.AdvanceDeviceService;
//import com.gsnms.scheduler.service.device.DeviceService;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.boot.context.event.ApplicationReadyEvent;
//import org.springframework.context.event.EventListener;
//import org.springframework.scheduling.annotation.Scheduled;
//import org.springframework.stereotype.Component;
//
//import java.io.IOException;
//import java.util.Optional;
//import java.util.stream.StreamSupport;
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
//    private ScheduledTaskForAclEntity scheduledTaskForAclEntity;
//
//    @Autowired
//    private CronConfig cronConfigForDeviceEntity;
//
//    @Autowired
//    private CronConfig cronConfigForDeviceProcessEntity;
//
//    @Autowired
//    private CronConfig cronConfigForAclEntity;
//
//    @Autowired
//    private DeviceService deviceService;
//
//    @Autowired
//    private AdvanceDeviceService advanceDeviceService;
//
//    @Autowired
//    private PollingIntervalRepository pollingIntervalRepository;
//
//    @EventListener(ApplicationReadyEvent.class)
//    public void runAfterStartup() {
//        // Fetch polling interval from ArangoDB
//        Iterable<PollingIntervalEntity> pollingEntities = pollingIntervalRepository.findAll();
//
//        // Convert Iterable to Stream and get the first entity
//        Optional<PollingIntervalEntity> pollingEntityOpt = StreamSupport.stream(pollingEntities.spliterator(), false).findFirst();
//
//        if (pollingEntityOpt.isPresent()) {
//            PollingIntervalEntity pollingEntity = pollingEntityOpt.get();
//
//            // Use polling values from DB, fallback to defaults if null
//            int devicePollingInterval = pollingEntity.getDevicePollingInterval() != null ? pollingEntity.getDevicePollingInterval() : 15;
//            int deviceProcessPollingInterval = pollingEntity.getDeviceProcessPollingInterval() != null ? pollingEntity.getDeviceProcessPollingInterval() : 30;
//            int aclPollingInterval = 1000; // Default, modify if needed
//
//
//            System.out.println("devicePollingInterval deviceProcessPollingInterval aclPollingInterval"+devicePollingInterval+ ", "+deviceProcessPollingInterval+", "+aclPollingInterval);
//
//            // Convert polling intervals to cron expressions
////            String deviceCron = getCronExpressionFromPollingInterval(devicePollingInterval);
////            String deviceProcessCron = getCronExpressionFromPollingInterval(deviceProcessPollingInterval);
////            String aclCron = getCronExpressionFromPollingInterval(aclPollingInterval);
//
//            String deviceCron = String.valueOf(devicePollingInterval);
//            String deviceProcessCron = String.valueOf(deviceProcessPollingInterval);
//            String aclCron = String.valueOf(aclPollingInterval);
//
//            // Apply values dynamically to cron expressions
//            cronConfigForDeviceEntity.setCronExpression(deviceCron);
//            scheduledTaskForDeviceEntity.enableScheduling();
//
//            cronConfigForDeviceProcessEntity.setCronExpression(deviceProcessCron);
//            scheduledTaskForDeviceProcessEntity.enableScheduling();
//
//            cronConfigForAclEntity.setCronExpression(aclCron);
//            scheduledTaskForAclEntity.enableScheduling();
//
//            System.out.println("Cron expressions updated from DB values: " +
//                    "Device: " + devicePollingInterval + "s (" + deviceCron + "), " +
//                    "Process: " + deviceProcessPollingInterval + "s (" + deviceProcessCron + "), " +
//                    "ACL: " + aclPollingInterval + "s (" + aclCron + ")");
//        } else {
//            System.out.println("No polling interval found in DB. Using default values.");
//        }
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
//    /**
//     * Converts devicePollingInterval (in seconds) into a proper cron expression.
//     */
//    private String getCronExpressionFromPollingInterval(int devicePollingInterval) {
//        System.out.println("device polling interval"+devicePollingInterval);
//        // Convert seconds to minutes if it's 60 or more
//        if (devicePollingInterval >= 60) {
//            int minutes = devicePollingInterval / 60;
//            return "0 */" + minutes + " * * * *";  // Run every 'minutes' interval
//        } else {
//            return "*/" + devicePollingInterval + " * * * * *";  // Run every 'seconds' interval
//        }
//    }
//}
//


