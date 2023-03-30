package com.gsnms.server.service.device;

import com.gsnms.server.dto.DeviceDTO;
import com.gsnms.server.model.Device;
import com.gsnms.server.model.IpDraft;
import com.gsnms.server.repo.DeviceRepository;
import com.gsnms.server.repo.IpDraftRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import static com.gsnms.server.utils.CommonUtils.*;

@Service
public class DeviceServiceImpl implements DeviceService {

    @Autowired
    private DeviceRepository deviceRepository;

    @Autowired
    private IpDraftRepository ipDraftRepository;

    public void syncDevices() throws IOException {
        List<IpDraft> ipDrafts = ipDraftRepository.findAll();
        List<String> inputDeviceIps = new ArrayList<>();
        ipDrafts.forEach(ipDraft -> {
            try {
                inputDeviceIps.addAll(getIpAddressList(ipDraft.getIpAddress(), ipDraft.getStartIp(), ipDraft.getEndIp()));
            } catch (IOException e) {
                throw new RuntimeException(e);
            }
        });
        List<Device> existingDevices = deviceRepository.findAll();
        List<String> existingDeviceIps = existingDevices.stream().map(Device::getDeviceIp).collect(Collectors.toList());
        Map<String, String> deviceMap = existingDevices.stream().collect(Collectors.toMap(Device::getDeviceIp, Device::getId));
        List<Device> newDevices = new ArrayList<>();
        Map<String, String> osVersionsMap = getOSVersions(inputDeviceIps);
        inputDeviceIps.forEach(inputDeviceIp -> {
            Device device = new Device();
            device.setDeviceIp(inputDeviceIp);
            device.setPreviousOsVersion(device.getOsVersion());
            device.setOsVersion(osVersionsMap.get(inputDeviceIp));
            if (existingDeviceIps.contains(device.getDeviceIp())) {
                device.setId(deviceMap.get(device.getDeviceIp()));
                newDevices.add(device);
            } else if (isValidOS(device.getOsVersion())) {
                newDevices.add(device);
            }
        });
        deviceRepository.saveAll(newDevices);
    }

    public List<Device> saveDevices(DeviceDTO deviceDTO) throws IOException {
        ipDraftRepository.save(IpDraft.mapFromDeviceDTO(deviceDTO));
        List<String> inputDeviceIps = getIpAddressList(deviceDTO.getIpAddress(), deviceDTO.getStartIp(), deviceDTO.getEndIp());
        List<String> existingDeviceIps = deviceRepository.findByDeviceIpIn(inputDeviceIps).stream().map(Device::getDeviceIp).collect(Collectors.toList());
        List<String> newDeviceIps = inputDeviceIps.stream().filter(ip -> !existingDeviceIps.contains(ip)).collect(Collectors.toList());
        List<Device> newDevices = new ArrayList<>();
        Map<String, String> osVersionsMap = getOSVersions(newDeviceIps);
        newDeviceIps.forEach(newDeviceIp -> {
            Device device = new Device();
            device.setDeviceIp(newDeviceIp);
            device.setOsVersion(osVersionsMap.get(device.getDeviceIp()));
            if (isValidOS(device.getOsVersion())) newDevices.add(device);
        });
        return deviceRepository.saveAll(newDevices);
    }

    public List<Device> fetchDevices() {
        return deviceRepository.findAll();
    }

}