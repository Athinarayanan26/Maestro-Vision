package com.gsnms.scheduler.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;

@Component
public class RunAfterStartupService {

    @Autowired
    private JobScheduler jobScheduler;

    @Autowired
    private ScheduledTaskForDeviceEntity scheduledTaskForDeviceEntity;

    @Autowired
    private ScheduledTaskForDeviceProcessEntity scheduledTaskForDeviceProcessEntity;

    @Autowired
    private CronConfig cronConfigForDeviceEntity;


    @EventListener(ApplicationReadyEvent.class)
    public void runAfterStartup() {

        cronConfigForDeviceEntity.setCronExpression("*/10 * * * * *");
        scheduledTaskForDeviceEntity.enableScheduling();

        cronConfigForDeviceEntity.setCronExpression("*/30 * * * * *");
        scheduledTaskForDeviceProcessEntity.enableScheduling();

    }

}
