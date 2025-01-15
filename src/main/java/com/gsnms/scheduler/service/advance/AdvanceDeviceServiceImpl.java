package com.gsnms.scheduler.service.advance;

import com.gsnms.scheduler.dto.DevicePingStatusDTO;
import com.gsnms.scheduler.entity.DevicesEntity;
import com.gsnms.scheduler.entity.advancePacketBroker.AdvancePBDeviceEntity;
import com.gsnms.scheduler.repository.AdvancePBDeviceRepository;
import com.gsnms.scheduler.repository.DeviceRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Async;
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
public class AdvanceDeviceServiceImpl implements AdvanceDeviceService{

    @Autowired
    private AdvancePBDeviceRepository advancePBDeviceRepository;

    private static final Logger LOGGER = LoggerFactory.getLogger(AdvanceDeviceServiceImpl.class);


    public void advancesyncDevices() throws IOException {
        List<AdvancePBDeviceEntity> deviceList = new ArrayList<>();
        Iterable<AdvancePBDeviceEntity> existingDevices = advancePBDeviceRepository.findAll();
        List<String> existingDeviceIps = StreamSupport.stream(existingDevices.spliterator(), false).collect(Collectors.toList()).stream().map(AdvancePBDeviceEntity::getDeviceId).collect(Collectors.toList());
        //Map<String, DevicesEntity> existingDeviceMap = StreamSupport.stream(existingDevices.spliterator(), false).collect(Collectors.toList()).stream().collect(Collectors.toMap(DevicesEntity::getDeviceId, Function.identity()));
        //List<DevicesEntity> newDevices = new ArrayList<>();
        // Map<String, String> osVersionsMap = getOSVersions(inputDeviceIps);
        Map<String, DevicePingStatusDTO> getPingStatusMap = getPingStatus(existingDeviceIps);
        for (AdvancePBDeviceEntity device : existingDevices) {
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
        advancePBDeviceRepository.saveAll(deviceList);
        LOGGER.info("Devices updated!");
    }

}
