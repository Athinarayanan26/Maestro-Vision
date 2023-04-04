package com.restconf.scheduler.controller;

import com.restconf.scheduler.dto.CronRequestDTO;
import com.restconf.scheduler.dto.InterfaceEdgesResponseDTO;
import com.restconf.scheduler.model.InterfaceEdge;
import com.restconf.scheduler.model.Interfaces;
import com.restconf.scheduler.repository.DeviceRepository;
import com.restconf.scheduler.service.DeviceService;
import com.restconf.scheduler.service.JobScheduler;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestTemplate;

import java.util.List;

@RestController
public class PropertyController {

    @Autowired
    private JobScheduler jobScheduler;

    @Autowired
    private DeviceService deviceService;

    @PostMapping("/scheduleJob")
    public void scheduleJob(@RequestBody CronRequestDTO requestDTO) {
        jobScheduler.scheduleJob(requestDTO.getCronExpression());
    }

    @GetMapping("/interface")
    public ResponseEntity<Iterable<Interfaces>> getInterfaces() {
        return deviceService.getInterfaces();
    }

    @GetMapping("/interface_edge")
    public ResponseEntity<List<InterfaceEdgesResponseDTO>> getInterfaceEdges() {
        return deviceService.getInterfaceEdges();
    }
}
