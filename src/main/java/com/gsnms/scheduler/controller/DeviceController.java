package com.gsnms.scheduler.controller;

import com.gsnms.scheduler.dto.CronRequestDTO;
import com.gsnms.scheduler.service.SonicDeviceService;
import com.gsnms.scheduler.service.JobScheduler;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class DeviceController {

    @Autowired
    private JobScheduler jobScheduler;

    @Autowired
    private SonicDeviceService deviceService;

    @PostMapping("/scheduleJob")
    public void scheduleJob(@RequestBody CronRequestDTO requestDTO) {
        jobScheduler.scheduleJob(requestDTO.getCronExpression());
    }
}
