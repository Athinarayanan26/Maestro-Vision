package com.restconf.scheduler.service;

import com.restconf.scheduler.model.Device;
import com.restconf.scheduler.repository.DeviceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SchedulerService {

    @Autowired
    private DeviceRepository deviceRepository;

    @Autowired
    private DeviceService deviceService;

//    @Scheduled(fixedDelayString = "${scheduler.fixedDelay}")
//    public void updateDevice() {
//        List<Device> deviceList = deviceRepository.findAll();
//
//        if(!deviceList.isEmpty()) {
//            deviceList.forEach(device -> {
//                if (device.getDeviceId() != null && device.getOsVersion().equalsIgnoreCase("sonic"))
//                    deviceService.updateSonicDevice(device);
//            });
//        }
//    }

}
