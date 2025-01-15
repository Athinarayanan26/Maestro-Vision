package com.gsnms.scheduler.service;

import com.gsnms.scheduler.service.advance.AdvanceDeviceService;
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

    @Autowired
    private AdvanceDeviceService advanceDeviceService;

    @Autowired
    private ScheduledTaskForAclEntity scheduledTaskForAclEntity;

    @EventListener(ApplicationReadyEvent.class)
    public void runAfterStartup() {

        cronConfigForDeviceEntity.setCronExpression("*/15 * * * * *");
        scheduledTaskForDeviceEntity.enableScheduling();

        cronConfigForDeviceEntity.setCronExpression("*/30 * * * * *");
        scheduledTaskForDeviceProcessEntity.enableScheduling();

        cronConfigForDeviceEntity.setCronExpression("*/1000 * * * * *");
        scheduledTaskForAclEntity.enableScheduling();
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
