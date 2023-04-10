package com.restconf.scheduler.controller;

import com.restconf.scheduler.dto.CronRequestDTO;
import com.restconf.scheduler.service.DeviceService;
import com.restconf.scheduler.service.JobScheduler;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class DeviceController {

    @Autowired
    private JobScheduler jobScheduler;

    @Autowired
    private DeviceService deviceService;

    @PostMapping("/scheduleJob")
    public void scheduleJob(@RequestBody CronRequestDTO requestDTO) {
        jobScheduler.scheduleJob(requestDTO.getCronExpression());
    }
}
