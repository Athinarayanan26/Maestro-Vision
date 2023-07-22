package com.gsnms.scheduler.service;

import com.gsnms.scheduler.entity.DevicesEntity;
import com.gsnms.scheduler.repository.DeviceRepository;
import com.gsnms.scheduler.utils.Constants;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.TaskScheduler;
import org.springframework.scheduling.support.CronTrigger;
import org.springframework.stereotype.Component;

import java.util.Collection;
import java.util.concurrent.ScheduledFuture;

@Component
public class ScheduledTaskForDeviceProcessEntity {

    @Autowired
    private CronConfig cronConfig;

    @Autowired
    private TaskScheduler taskScheduler;

    private ScheduledFuture<?> scheduledFuture;

    @Autowired
    private DeviceRepository deviceRepository;

    @Autowired
    private GoldstoneDeviceService goldstoneDeviceService;

    @Autowired
    private SonicDeviceService sonicDeviceService;

    @Autowired
    private OcnosDeviceService ocnosDeviceService;

    public void enableScheduling() {
        String cronExpression = cronConfig.getCronExpression();
        if (scheduledFuture != null) {
            scheduledFuture.cancel(false);
        }
        scheduledFuture = taskScheduler.schedule(this::executeTask, new CronTrigger(cronExpression));
    }

    public void disableScheduling() {
        if (scheduledFuture != null) {
            scheduledFuture.cancel(false);
        }
    }

    private void executeTask() {
        Iterable<DevicesEntity> deviceList = deviceRepository.findAll();

        if (((Collection<?>) deviceList).size() > 0) {
            deviceList.forEach(device -> {
                if (device.getDeviceId() != null && device.getStatus().equalsIgnoreCase("Reachable")) {
                    if (device.getOsVersion().equalsIgnoreCase(Constants.SONIC)) {
                        sonicDeviceService.updateSonicDeviceSystemProcessInfo(device);
                        sonicDeviceService.updateSonicPacketBrokerInfo(device.getDeviceId());
                        sonicDeviceService.updateSonicPacketBrokerPortChannelInfo(device.getDeviceId());
                    } else if (device.getOsVersion().equalsIgnoreCase(Constants.GOLDSTONE))
                        goldstoneDeviceService.updateGoldstoneDeviceSystemProcessInfo(device);
                    else if (device.getOsVersion().equalsIgnoreCase(Constants.OCNOS))
                        ocnosDeviceService.updateOcnosDeviceSystemProcessInfo(device);
                }
            });
        }
    }
}