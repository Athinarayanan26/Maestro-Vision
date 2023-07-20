package com.gsnms.scheduler.service;

import com.gsnms.scheduler.service.device.DeviceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.io.IOException;

@Component
public class RunAfterStartupService {

    @Autowired
    private ScheduledTaskForDeviceEntity scheduledTaskForDeviceEntity;

    @Autowired
    private ScheduledTaskForDeviceProcessEntity scheduledTaskForDeviceProcessEntity;

    @Autowired
    private CronConfig cronConfigForDeviceEntity;

    @Autowired
    private DeviceService deviceService;


    @EventListener(ApplicationReadyEvent.class)
    public void runAfterStartup() {

        cronConfigForDeviceEntity.setCronExpression("*/10 * * * * *");
        scheduledTaskForDeviceEntity.enableScheduling();

        cronConfigForDeviceEntity.setCronExpression("*/30 * * * * *");
        scheduledTaskForDeviceProcessEntity.enableScheduling();
    }

    @Scheduled(cron = "0 */5 * * * *")
    public void updateDeviceOSVersions() throws IOException {
        deviceService.syncDevices();
    }

}
