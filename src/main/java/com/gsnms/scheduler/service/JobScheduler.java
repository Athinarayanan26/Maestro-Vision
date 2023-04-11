package com.gsnms.scheduler.service;

import com.gsnms.scheduler.model.Device;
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
    private DeviceService deviceService;

    public void scheduleJob(String cronExpression) {
        Runnable job = () -> {
            Iterable<Device> deviceList = deviceRepository.findAll();

            if(((Collection<?>)deviceList).size() > 0) {
                deviceList.forEach(device -> {
                    if (device.getDeviceId() != null && device.getOsVersion().equalsIgnoreCase("sonic"))
                        deviceService.updateSonicDevice(device);
                });
            }
        };
        taskScheduler.schedule(job, new CronTrigger(cronExpression));
    }
}

