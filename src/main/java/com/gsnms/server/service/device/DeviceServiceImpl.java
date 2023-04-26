package com.gsnms.server.service.device;

import com.gsnms.server.dto.DeviceDTO;
import com.gsnms.server.dto.DeviceInterfaceResponseDTO;
import com.gsnms.server.dto.InterfaceEdgesResponseDTO;
import com.gsnms.server.dto.InterfaceResponseDTO;
import com.gsnms.server.entity.DevicesEntity;
import com.gsnms.server.entity.InterfaceEdgeEntity;
import com.gsnms.server.entity.InterfacesEntity;
import com.gsnms.server.entity.IpDraftEntity;
import com.gsnms.server.repository.DeviceRepository;
import com.gsnms.server.repository.InterfaceEdgeRepository;
import com.gsnms.server.repository.InterfacesRepository;
import com.gsnms.server.repository.IpDraftRepository;
import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.util.*;
import java.util.function.Function;
import java.util.stream.Collectors;
import java.util.stream.StreamSupport;

import static com.gsnms.server.utils.CommonUtils.*;

@Service
public class DeviceServiceImpl implements DeviceService {

    @Autowired
    private DeviceRepository deviceRepository;

    @Autowired
    private IpDraftRepository ipDraftRepository;

    @Autowired
    private InterfacesRepository interfacesRepository;

    @Autowired
    private InterfaceEdgeRepository interfaceEdgeRepository;

    public void syncDevices() throws IOException {
        Iterable<IpDraftEntity> ipDrafts = ipDraftRepository.findAll();
        List<String> inputDeviceIps = new ArrayList<>();
        ipDrafts.forEach(ipDraft -> {
            try {
                inputDeviceIps.addAll(getIpAddressList(ipDraft.getIpAddress(), ipDraft.getStartIp(), ipDraft.getEndIp()));
            } catch (IOException e) {
                throw new RuntimeException(e);
            }
        });
        Iterable<DevicesEntity> existingDevices = deviceRepository.findAll();
        List<String> existingDeviceIps = StreamSupport.stream(existingDevices.spliterator(), false).collect(Collectors.toList()).stream().map(DevicesEntity::getDeviceId).collect(Collectors.toList());
        Map<String, DevicesEntity> existingDeviceMap = StreamSupport.stream(existingDevices.spliterator(), false).collect(Collectors.toList()).stream().collect(Collectors.toMap(DevicesEntity::getDeviceId, Function.identity()));
        List<DevicesEntity> newDevices = new ArrayList<>();
        Map<String, String> osVersionsMap = getOSVersions(inputDeviceIps);
        inputDeviceIps.forEach(inputDeviceIp -> {
            DevicesEntity device = new DevicesEntity();
            device.setDeviceId(inputDeviceIp);
            device.setOsVersion(osVersionsMap.get(inputDeviceIp));
            if (existingDeviceIps.contains(device.getDeviceId())) {
                DevicesEntity existDevice = existingDeviceMap.get(device.getDeviceId());
                device.setId(existDevice.getId());
                device.setPreviousOsVersion(existDevice.getOsVersion());
                device.setUsername(existDevice.getUsername());
                device.setPassword(existDevice.getPassword());
                newDevices.add(device);
            } else if (isValidOS(device.getOsVersion())) {
                newDevices.add(device);
            }
        });
        deviceRepository.saveAll(newDevices);
    }

    @Override
    public Iterable<DevicesEntity> saveDevices(DeviceDTO deviceDTO) throws IOException {
        ipDraftRepository.save(IpDraftEntity.mapFromDeviceDTO(deviceDTO));
        List<String> inputDeviceIps = getIpAddressList(deviceDTO.getIpAddress(), deviceDTO.getStartIp(), deviceDTO.getEndIp());
        List<String> existingDeviceIps = deviceRepository.findByDeviceIdIn(inputDeviceIps).stream().map(DevicesEntity::getDeviceId).collect(Collectors.toList());
        List<String> newDeviceIps = inputDeviceIps.stream().filter(ip -> !existingDeviceIps.contains(ip)).collect(Collectors.toList());
        List<DevicesEntity> newDevices = new ArrayList<>();
        Map<String, String> osVersionsMap = getOSVersions(newDeviceIps);
        newDeviceIps.forEach(newDeviceIp -> {
            DevicesEntity device = new DevicesEntity();
            device.setDeviceId(newDeviceIp);
            device.setUsername(deviceDTO.getUsername());
            device.setPassword(deviceDTO.getPassword());
            device.setOsVersion(osVersionsMap.get(device.getDeviceId()));
            if (isValidOS(device.getOsVersion())) newDevices.add(device);
        });
        return deviceRepository.saveAll(newDevices);
    }

    @Override
    public Iterable<DevicesEntity> fetchDevices() {
        return deviceRepository.findAll();
    }

    @Override
    public ResponseEntity<List<InterfaceResponseDTO>> getInterfaces() {
        Iterable<InterfacesEntity> interfaceList = interfacesRepository.findAll();
        Set<InterfaceResponseDTO> interfaceResponseDTOList = new HashSet<>();

        interfaceList.forEach(interfaceNode -> {
            interfaceResponseDTOList.add(new InterfaceResponseDTO(interfaceNode));
        });

        return ResponseEntity.ok(new ArrayList<>(interfaceResponseDTOList));
    }

    @Override
    public ResponseEntity<List<DeviceInterfaceResponseDTO>> getInterfacesByDeviceId(String deviceId) {
//        List<InterfaceResponseDTO> interfaceResponseDTOList = new ArrayList<>();
//        String macAddress = deviceId.equals("172.26.199") ? "0800.271d.da29" : "0800.27d2.cc0a";
        List<DeviceInterfaceResponseDTO> deviceInterfaceResponseDTOList = new ArrayList<>();
        Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(deviceId);

        if (devicesEntityOptional.isPresent()) {
            DevicesEntity devicesEntity = devicesEntityOptional.get();
            if (devicesEntity.getOsVersion().equalsIgnoreCase("ocnos")) {
                deviceInterfaceResponseDTOList = (List<DeviceInterfaceResponseDTO>) devicesEntity.getInterfaces();
            }
        }

//        Iterable<InterfacesEntity> interfacesEntityIterable = interfacesRepository.findByHostnameAndDirection(macAddress, "to");
//        interfacesEntityIterable.forEach(interfaceNode -> {
//            interfaceResponseDTOList.add(new InterfaceResponseDTO(interfaceNode));
//        });
        return ResponseEntity.ok(deviceInterfaceResponseDTOList);
    }

    @Override
    public ResponseEntity<List<InterfaceEdgesResponseDTO>> getInterfaceEdges() {
        List<InterfaceEdgesResponseDTO> interfaceEdgesResponseDTOList = new ArrayList<>();
        List<InterfaceEdgesResponseDTO> link2ResponseDTOList = new ArrayList<>();
        Iterable<InterfaceEdgeEntity> interfaceEdgeIterable = interfaceEdgeRepository.findAll();
        interfaceEdgeIterable.forEach(interfaceEdge -> {
            if (!interfaceEdge.getTo().getFromLinkName().equals("eth0"))
                interfaceEdgesResponseDTOList.add(new InterfaceEdgesResponseDTO(interfaceEdge));
        });

        for (int i = 0; i < interfaceEdgesResponseDTOList.size(); i++) {
            for (int j = i + 1; j < interfaceEdgesResponseDTOList.size(); j++) {
                if (interfaceEdgesResponseDTOList.get(i).getFrom().equals(interfaceEdgesResponseDTOList.get(j).getTo()) && interfaceEdgesResponseDTOList.get(i).getTo().equals(interfaceEdgesResponseDTOList.get(j).getFrom()) && interfaceEdgesResponseDTOList.get(i).getFromLinkName().equals(interfaceEdgesResponseDTOList.get(j).getToLinkName()) && interfaceEdgesResponseDTOList.get(i).getToLinkName().equals(interfaceEdgesResponseDTOList.get(j).getFromLinkName())) {
                    interfaceEdgesResponseDTOList.get(i).setArrows("from, to");
                    link2ResponseDTOList.add(interfaceEdgesResponseDTOList.get(j));
                } else {
                    interfaceEdgesResponseDTOList.get(i).setArrows("from");
                }
            }
        }
        link2ResponseDTOList.forEach(response -> interfaceEdgesResponseDTOList.remove(response));

        return ResponseEntity.ok(interfaceEdgesResponseDTOList);
    }

}