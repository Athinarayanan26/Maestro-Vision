package com.gsnms.scheduler.service;

import org.springframework.context.annotation.Configuration;

@Configuration
public class CronConfig {

    private String cronExpression;

    public String getCronExpression() {
        return cronExpression;
    }

    public void setCronExpression(String cronExpression) {
        this.cronExpression = cronExpression;
    }
}