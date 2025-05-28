package com.gsnms.scheduler.controller;

import com.gsnms.scheduler.service.CronConfig;
import com.gsnms.scheduler.service.ScheduledTaskForAclEntity;
import com.gsnms.scheduler.service.ScheduledTaskForDeviceEntity;
import com.gsnms.scheduler.service.ScheduledTaskForDeviceProcessEntity;
import com.gsnms.scheduler.service.device.DeviceService;
import com.gsnms.scheduler.utils.Constants;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/scheduler")
public class SchedulerController {

    @Autowired
    private ScheduledTaskForDeviceEntity scheduledTaskForDeviceEntity;

    @Autowired
    private ScheduledTaskForDeviceProcessEntity scheduledTaskForDeviceProcessEntity;

    @Autowired
    private ScheduledTaskForAclEntity scheduledTaskForAclEntity;

    @Autowired
    private CronConfig cronConfig;

    @Autowired
    private DeviceService deviceService;

    @PostMapping("/device/start")
    public ResponseEntity<String> startDeviceScheduler(@RequestParam("expression") String expression) {
        expression = "*/" + expression + " * * * * *";
        scheduledTaskForDeviceEntity.disableScheduling();
        cronConfig.setCronExpression(expression);
        scheduledTaskForDeviceEntity.enableScheduling(expression);
        return ResponseEntity.ok(Constants.SCHEDULER_STARTED);
    }

    @PostMapping("/device/stop")
    public ResponseEntity<String> stopDeviceScheduler() {
        scheduledTaskForDeviceEntity.disableScheduling();
        return ResponseEntity.ok(Constants.SCHEDULER_STOPPED);
    }

    @PostMapping("/process/start")
    public ResponseEntity<String> startDeviceProcessScheduler(@RequestParam("expression") String expression) {
        expression = "*/" + expression + " * * * * *";
        scheduledTaskForDeviceProcessEntity.disableScheduling();
        cronConfig.setCronExpression(expression);
        scheduledTaskForDeviceProcessEntity.enableScheduling(expression);
        return ResponseEntity.ok(Constants.SCHEDULER_STARTED);
    }

    @PostMapping("/process/stop")
    public ResponseEntity<String> stopDeviceProcessScheduler() {
        scheduledTaskForDeviceProcessEntity.disableScheduling();
        return ResponseEntity.ok(Constants.SCHEDULER_STOPPED);
    }

    @GetMapping("/refresh")
    public ResponseEntity<Object> refreshDevice() throws IOException {
        deviceService.syncDevices();
        return ResponseEntity.ok("Refreshed Successfully");
    }
}

