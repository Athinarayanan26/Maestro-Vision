package com.restconf.scheduler.service;

import com.restconf.scheduler.model.Device;
import com.restconf.scheduler.repository.DeviceRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class DeviceService {

    @Autowired
    private DeviceRepository deviceRepository;

    @Autowired
    private RestTemplate restTemplate;

    private static final Logger LOGGER = LoggerFactory.getLogger(SchedulerService.class);

    @Async
    public void updateSonicDevice(Device device) {
        try {
            Object interfaceList, lldpList;
            interfaceList = restTemplate.getForObject("https://" + device.getDeviceId() + "/restconf/data/openconfig-interfaces:interfaces",
                    Object.class);
            lldpList = restTemplate.getForObject("https://" + device.getDeviceId() + "/restconf/data/openconfig-lldp:lldp",
                    Object.class);
            System.out.println(interfaceList);
            System.out.println(lldpList);
            device.setInterfaces(interfaceList);
            device.setLldp(interfaceList);
            deviceRepository.save(device);

            LOGGER.info("Updating device: " + device.getDeviceId());
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
    }

}
