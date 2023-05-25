package com.gsnms.scheduler.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;

@Component
public class RunAfterStartupService {

    @Autowired
    private JobScheduler jobScheduler;

    @EventListener(ApplicationReadyEvent.class)
    public void runAfterStartup() {

        jobScheduler.scheduleJob("*/10 * * * * *");

        jobScheduler.scheduleJobForSystemProcessInfo("*/30 * * * * *");
    }

}
