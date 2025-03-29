package com.gsnms.scheduler.service;

import com.gsnms.scheduler.entity.DevicesEntity;
import com.gsnms.scheduler.entity.advancePacketBroker.AdvancePBDeviceEntity;
import com.gsnms.scheduler.repository.AdvancePBDeviceRepository;
import com.gsnms.scheduler.repository.DeviceRepository;
import com.gsnms.scheduler.utils.Constants;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.TaskScheduler;
import org.springframework.scheduling.support.CronTrigger;
import org.springframework.stereotype.Component;

import java.util.Collection;
import java.util.concurrent.ScheduledFuture;

@Component
public class ScheduledTaskForDeviceEntity {

    private static final Logger LOGGER = LoggerFactory.getLogger(ScheduledTaskForDeviceEntity.class);

    boolean login;

    @Autowired
    private CronConfig cronConfig;

    @Autowired
    private TaskScheduler taskScheduler;

    private ScheduledFuture<?> scheduledFuture;

    @Autowired
    private DeviceRepository deviceRepository;

    @Autowired
    private AdvancePBDeviceRepository advancePBDeviceRepository;

    @Autowired
    private SonicDeviceService sonicDeviceService;

    @Autowired
    private AdvancePacketBrokerService advancePacketBrokerService;

//    public void enableScheduling() {
//        String cronExpression = cronConfig.getCronExpression();
//        System.out.println("Cron Expression"+cronExpression);
//        if (scheduledFuture != null) {
//            scheduledFuture.cancel(false);
//        }
//        scheduledFuture = taskScheduler.schedule(this::executeTask, new CronTrigger(cronExpression));
//    }


    public void enableScheduling() {
        String cronExpression = cronConfig.getCronExpression();
        System.out.println("Original Cron Expression: " + cronExpression);

        // Convert seconds to minutes
        String convertedCronExpression = convertSecondsToMinutes(cronExpression);

        System.out.println("Converted Cron Expression: " + convertedCronExpression);

        if (scheduledFuture != null) {
            scheduledFuture.cancel(false);
        }
        scheduledFuture = taskScheduler.schedule(this::executeTask, new CronTrigger(convertedCronExpression));
    }

    private String convertSecondsToMinutes(String cronExpression) {
        // Check if cron has seconds (6 parts instead of 5)
        String[] parts = cronExpression.split(" ");

        if (parts.length == 6) {
            try {
                int seconds = Integer.parseInt(parts[0].replace("*/", ""));
                int minutes = seconds / 60; // Convert to minutes

                if (minutes == 0) minutes = 1; // Minimum interval should be 1 min

                return "0 */" + minutes + " * * * *"; // New cron format
            } catch (NumberFormatException e) {
                System.err.println("Invalid cron expression format: " + cronExpression);
            }
        }
        return cronExpression; // Return original if conversion fails
    }


    public void disableScheduling() {
        if (scheduledFuture != null) {
            scheduledFuture.cancel(false);
        }
    }

    private void executeTask() {
        LOGGER.info("DEVICE ENTITY");
        Iterable<DevicesEntity> deviceList = deviceRepository.findAll();
        Iterable<AdvancePBDeviceEntity> advanceDeviceList = advancePBDeviceRepository.findAll();


        if (((Collection<?>) deviceList).size() > 0) {
            deviceList.forEach(device -> {
                if (device.getDeviceId() != null && device.getStatus().equalsIgnoreCase("Reachable")) {
                    if (device.getOsVersion().equalsIgnoreCase(Constants.SONIC)) {
                        System.out.println("SONIC START DEVICE ENTITY:" + device.getDeviceId());
                        sonicDeviceService.updateSonicDevice(device);
                        sonicDeviceService.updateSonicDeviceRuleInfo(device.getDeviceId());
                        System.out.println("SONIC END DEVICE ENTITY" + device.getDeviceId());
                        //sonicDeviceService.updateSonicMapRule(device.getDeviceId());
                    }
                }
            });
        }
        /*
        if (((Collection<?>) advanceDeviceList).size() > 0) {
            advanceDeviceList.forEach(device -> {
                if (device.getDeviceId() != null && device.getStatus().equalsIgnoreCase("Reachable")) {
                    if (device.getOsVersion().equalsIgnoreCase(Constants.OCTEONTX)) {

                            //advancePacketBrokerService.updateDeviceStatistic(device.getDeviceId());
                            //advancePacketBrokerService.updateSystem(device.getDeviceId());
//                       advancePacketBrokerService.updateAdvanceDevice(device);
//                       advancePacketBrokerService.updateAdvanceRuleInfo(device.getDeviceId());
                    }

                }
            });
        }
       */
    }
}


