package com.gsnms.scheduler.service;

import com.gsnms.scheduler.entity.DevicesEntity;
import com.gsnms.scheduler.repository.DeviceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.TaskScheduler;
import org.springframework.scheduling.support.CronTrigger;
import org.springframework.stereotype.Component;

import java.util.Collection;

@Component
public class JobScheduler {

    @Autowired
    private TaskScheduler taskScheduler;

    @Autowired
    private DeviceRepository deviceRepository;

    @Autowired
    private SonicDeviceService deviceService;

    @Autowired
    private OcnosDeviceService ocnosDeviceService;
    
    @Autowired
    private GoldstoneDeviceService goldstoneDeviceService;

    public void scheduleJob(String cronExpression) {
        Runnable job = () -> {
            Iterable<DevicesEntity> deviceList = deviceRepository.findAll();

            if(((Collection<?>)deviceList).size() > 0) {
                deviceList.forEach(device -> {
                    if (device.getDeviceId() != null) {
                        if(device.getOsVersion().equalsIgnoreCase("sonic"))
                            deviceService.updateSonicDevice(device);
                        else if (device.getOsVersion().equalsIgnoreCase("ocnos"))
                            ocnosDeviceService.updateOcnosDevice(device);
                        else if (device.getOsVersion().equalsIgnoreCase("goldstone"))
                        	goldstoneDeviceService.updateGoldstoneDevice(device);
                    }
                });
            }
        };
        taskScheduler.schedule(job, new CronTrigger(cronExpression));
    }

    public void scheduleJobForSystemProcessInfo(String cronExpression) {
        Runnable job = () -> {
            Iterable<DevicesEntity> deviceList = deviceRepository.findAll();

            if(((Collection<?>)deviceList).size() > 0) {
                deviceList.forEach(device -> {
                    if (device.getDeviceId() != null) {
                        if (device.getOsVersion().equalsIgnoreCase("goldstone"))
                            goldstoneDeviceService.updateGoldstoneDeviceSystemProcessInfo(device);
                    }
                });
            }
        };
        taskScheduler.schedule(job, new CronTrigger(cronExpression));
    }
}

