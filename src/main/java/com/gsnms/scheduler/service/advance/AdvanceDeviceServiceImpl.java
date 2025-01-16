package com.gsnms.scheduler.service.advance;

import com.gsnms.scheduler.dto.DevicePingStatusDTO;
import com.gsnms.scheduler.entity.advancePacketBroker.AdvancePBDeviceEntity;
import com.gsnms.scheduler.repository.AdvancePBDeviceRepository;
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

        Map<String, DevicePingStatusDTO> getPingStatusMap = getPingStatus(existingDeviceIps);
        for (AdvancePBDeviceEntity device : existingDevices) {
            device.setStatus(getPingStatusMap.get(device.getDeviceId()).getStatus());
            device.setPingTime(getPingStatusMap.get(device.getDeviceId()).getPingDelay());
            deviceList.add(device);
        }
        advancePBDeviceRepository.saveAll(deviceList);
        LOGGER.info("OcteonX Devices Status updated!");
    }
}