package com.gsnms.server.service.scheduler;

import com.gsnms.server.service.device.DeviceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.io.IOException;

@Service
public class SchedulerServiceImpl implements SchedulerService {

    @Autowired
    private DeviceService deviceService;

    //@Scheduled(cron = "0 */5 * ? * *")
    public void updateDeviceOSVersions() throws IOException {
        deviceService.syncDevices();
    }

}