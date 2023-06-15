package com.gsnms.scheduler.controller;

import com.gsnms.scheduler.service.CronConfig;
import com.gsnms.scheduler.service.ScheduledTaskForDeviceEntity;
import com.gsnms.scheduler.service.ScheduledTaskForDeviceProcessEntity;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/scheduler")
public class SchedulerController {

    @Autowired
    private ScheduledTaskForDeviceEntity scheduledTaskForDeviceEntity;

    @Autowired
    private ScheduledTaskForDeviceProcessEntity scheduledTaskForDeviceProcessEntity;

    @Autowired
    private CronConfig cronConfig;

    @PostMapping("/device/start")
    public ResponseEntity<String> startDeviceScheduler(@RequestParam("expression") String expression) {
        expression = "*/" + expression + " * * * * *";
        scheduledTaskForDeviceEntity.disableScheduling();
        cronConfig.setCronExpression(expression);
        scheduledTaskForDeviceEntity.enableScheduling();
        return ResponseEntity.ok("Scheduler started with new cron expression");
    }

    @PostMapping("/device/stop")
    public ResponseEntity<String> stopDeviceScheduler() {
        scheduledTaskForDeviceEntity.disableScheduling();
        return ResponseEntity.ok("Scheduler stopped");
    }

    @PostMapping("/process/start")
    public ResponseEntity<String> startDeviceProcessScheduler(@RequestParam("expression") String expression) {
        expression = "*/" + expression + " * * * * *";
        scheduledTaskForDeviceProcessEntity.disableScheduling();
        cronConfig.setCronExpression(expression);
        scheduledTaskForDeviceProcessEntity.enableScheduling();
        return ResponseEntity.ok("Scheduler started with new cron expression");
    }

    @PostMapping("/process/stop")
    public ResponseEntity<String> stopDeviceProcessScheduler() {
        scheduledTaskForDeviceProcessEntity.disableScheduling();
        return ResponseEntity.ok("Scheduler stopped");
    }
}

