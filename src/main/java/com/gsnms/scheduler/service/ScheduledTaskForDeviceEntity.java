package com.gsnms.scheduler.service;

import com.gsnms.scheduler.entity.DevicesEntity;
import com.gsnms.scheduler.entity.advancePacketBroker.AdvancePBDeviceEntity;
import com.gsnms.scheduler.repository.AdvancePBDeviceRepository;
import com.gsnms.scheduler.repository.DeviceRepository;
import com.gsnms.scheduler.utils.Constants;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.TaskScheduler;
import org.springframework.scheduling.support.CronTrigger;
import org.springframework.stereotype.Component;

import java.util.Collection;
import java.util.concurrent.ScheduledFuture;

@Component
public class ScheduledTaskForDeviceEntity {

    boolean login;

    @Autowired
    private CronConfig cronConfig;

    @Autowired
    private TaskScheduler taskScheduler;

    private ScheduledFuture<?> scheduledFuture;

    @Autowired
    private DeviceRepository deviceRepository;

    @Autowired
    private AdvancePBDeviceRepository advancePBDeviceRepository;

    @Autowired
    private SonicDeviceService sonicDeviceService;

    @Autowired
    private AdvancePacketBrokerService advancePacketBrokerService;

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
        Iterable<AdvancePBDeviceEntity> advanceDeviceList = advancePBDeviceRepository.findAll();


        if (((Collection<?>) deviceList).size() > 0) {
            deviceList.forEach(device -> {
                if (device.getDeviceId() != null && device.getStatus().equalsIgnoreCase("Reachable")) {
                    if (device.getOsVersion().equalsIgnoreCase(Constants.SONIC)) {
                        sonicDeviceService.updateSonicDevice(device);
                        sonicDeviceService.updateSonicDeviceRuleInfo(device.getDeviceId());
                        //sonicDeviceService.updateSonicMapRule(device.getDeviceId());
                    }
                }
            });
        }
        if (((Collection<?>) advanceDeviceList).size() > 0) {
            advanceDeviceList.forEach(device -> {
                if (device.getDeviceId() != null && device.getStatus().equalsIgnoreCase("Reachable")) {
                    if (device.getOsVersion().equalsIgnoreCase(Constants.OCTEONTX)) {
                            advancePacketBrokerService.updateDeviceStatistic(device.getDeviceId());
//                       advancePacketBrokerService.updateAdvanceDevice(device);
//                       advancePacketBrokerService.updateAdvanceRuleInfo(device.getDeviceId());
                    }

                }
            });
        }
    }
}
