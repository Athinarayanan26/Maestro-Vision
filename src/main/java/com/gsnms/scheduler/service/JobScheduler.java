package com.gsnms.scheduler.service;

import com.gsnms.scheduler.entity.DevicesEntity;
import com.gsnms.scheduler.repository.DeviceRepository;
import com.gsnms.scheduler.utils.Constants;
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

    public void scheduleJob(String cronExpression) {
        Runnable job = () -> {
            Iterable<DevicesEntity> deviceList = deviceRepository.findAll();

            if(((Collection<?>)deviceList).size() > 0) {
                deviceList.forEach(device -> {
                    if (device.getDeviceId() != null) {
                        if(device.getOsVersion().equalsIgnoreCase(Constants.SONIC)) {
                            deviceService.updateSonicDevice(device);
                            deviceService.updateSonicDeviceRuleInfo(device.getDeviceId());
                        }
                    }
                });
            }
        };
        taskScheduler.schedule(job, new CronTrigger(cronExpression));
    }
}

