package com.restconf.scheduler.controller;

import com.restconf.scheduler.CronRequestDTO;
import com.restconf.scheduler.service.JobScheduler;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.env.Environment;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class PropertyController {

    @Autowired
    private Environment environment;

    @Autowired
    private JobScheduler jobScheduler;

    @PostMapping("/scheduleJob")
    public void scheduleJob(@RequestBody CronRequestDTO requestDTO) {
        jobScheduler.scheduleJob(requestDTO.getCronExpression());
    }
}
