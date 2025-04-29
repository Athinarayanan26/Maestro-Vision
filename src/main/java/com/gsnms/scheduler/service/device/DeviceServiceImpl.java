package com.gsnms.scheduler.service.device;

import com.gsnms.scheduler.dto.DevicePingStatusDTO;
import com.gsnms.scheduler.entity.DevicesEntity;
import com.gsnms.scheduler.repository.DeviceRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;
import java.util.stream.StreamSupport;

import static com.gsnms.scheduler.utils.CommonUtils.getPingStatus;
import static com.gsnms.scheduler.utils.CommonUtils.isValidOS;

@Service
public class DeviceServiceImpl implements DeviceService{

    @Autowired
    private DeviceRepository deviceRepository;

    private static final Logger LOGGER = LoggerFactory.getLogger(DeviceServiceImpl.class);

    /*
    public void syncDevices() throws IOException {
        List<DevicesEntity> deviceList = new ArrayList<>();
        Iterable<DevicesEntity> existingDevices = deviceRepository.findAll();
        List<String> existingDeviceIps = StreamSupport.stream(existingDevices.spliterator(), false).collect(Collectors.toList()).stream().map(DevicesEntity::getDeviceId).collect(Collectors.toList());
        //Map<String, DevicesEntity> existingDeviceMap = StreamSupport.stream(existingDevices.spliterator(), false).collect(Collectors.toList()).stream().collect(Collectors.toMap(DevicesEntity::getDeviceId, Function.identity()));
        //List<DevicesEntity> newDevices = new ArrayList<>();
        // Map<String, String> osVersionsMap = getOSVersions(inputDeviceIps);
        Map<String, DevicePingStatusDTO> getPingStatusMap = getPingStatus(existingDeviceIps);
        for (DevicesEntity device : existingDevices) {
            device.setStatus(getPingStatusMap.get(device.getDeviceId()).getStatus());
            device.setPingTime(getPingStatusMap.get(device.getDeviceId()).getPingDelay());
            deviceList.add(device);
        }
//        existingDevices.forEach(inputDeviceIp -> {
//            DevicesEntity device = new DevicesEntity();
//            device.setDeviceId(inputDeviceIp);
//            if (existingDeviceIps.contains(device.getDeviceId())) {
//                DevicesEntity existDevice = existingDeviceMap.get(device.getDeviceId());
//                device.setId(existDevice.getId());
//                device.setPreviousOsVersion(existDevice.getOsVersion());
//                device.setUsername(existDevice.getUsername());
//                device.setPassword(existDevice.getPassword());
//                device.setInterfaces(existDevice.getInterfaces());
//                device.setOsVersion(existDevice.getOsVersion());
//                device.setLldp(existDevice.getLldp());
//                device.setSystemInfo(existDevice.getSystemInfo());
//                device.setPiuResult(existDevice.getPiuResult());
//                device.setSoftwareVersion(existDevice.getSoftwareVersion());
//                device.setCustomGraphFieldList(existDevice.getCustomGraphFieldList());
//                device.setCustomOidFieldList(existDevice.getCustomOidFieldList());
//                device.setStatus(getPingStatusMap.get(device.getDeviceId()).getStatus());
//                device.setPingTime(getPingStatusMap.get(device.getDeviceId()).getPingDelay());
//                newDevices.add(device);
//            } else if (isValidOS(device.getOsVersion())) {
//                newDevices.add(device);
//            }
//        });
        deviceRepository.saveAll(deviceList);


        LOGGER.info("Sonic Devices Status updated!");
    }
    */
    public void syncDevices() throws IOException {

        List<DevicesEntity> existingDevices = (List<DevicesEntity>) deviceRepository.findAll();

        // Collect device IDs while iterating once
        List<String> deviceIds = existingDevices.stream()
                .map(DevicesEntity::getDeviceId)
                .collect(Collectors.toList());

        Map<String, DevicePingStatusDTO> pingStatusMap = getPingStatus(deviceIds);

        // Update devices using parallelStream for better performance
        existingDevices.parallelStream().forEach(device -> {
            DevicePingStatusDTO pingStatus = pingStatusMap.get(device.getDeviceId());
            if (pingStatus != null) {
                device.setStatus(pingStatus.getStatus());
                device.setPingTime(pingStatus.getPingDelay());
            }
        });

        // Batch save updated devices
        deviceRepository.saveAll(existingDevices);
        LOGGER.info("Sonic Devices Status updated! | Total devices updated: {}", existingDevices.size());
    }


}
