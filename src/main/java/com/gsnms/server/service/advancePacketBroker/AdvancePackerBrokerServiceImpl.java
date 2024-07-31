package com.gsnms.server.service.advancePacketBroker;

import com.gsnms.server.dto.AlarmResponseDTO;
import com.gsnms.server.dto.BaseResponseDTO;
import com.gsnms.server.dto.advancePacketBroker.AdvanceDeviceDTO;
import com.gsnms.server.entity.AdvanceDeviceEntity;
import com.gsnms.server.entity.AdvanceEventEntity;
import com.gsnms.server.entity.DevicesEntity;
import com.gsnms.server.entity.EventEntity;
import com.gsnms.server.repository.AdvanceAlarmRepository;
import com.gsnms.server.repository.AdvanceDeviceRepository;
import com.gsnms.server.repository.DeviceRepository;
import com.gsnms.server.utils.AdvanceCommonUtils;
import com.gsnms.server.utils.CommonUtils;
import com.gsnms.server.utils.ObjectToDtoConverter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.io.IOException;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class AdvancePackerBrokerServiceImpl implements AdvancePackerBrokerService {
    @Autowired
    private AdvanceCommonUtils advanceCommonUtils;

    @Autowired
    private RestTemplate restTemplate;

    @Autowired
    private AdvanceDeviceRepository advanceDeviceRepository;

    @Autowired
    private AdvanceAlarmRepository alarmRepository;



    @Override
    public ResponseEntity<BaseResponseDTO> saveAdvanceDevices(AdvanceDeviceDTO advanceDeviceDTO) throws IOException {
        if (advanceDeviceDTO.getIpAddress() != null) {
            Optional<AdvanceDeviceEntity> devicesEntityOptional = advanceDeviceRepository.findByDeviceId(advanceDeviceDTO.getIpAddress());
            if (!devicesEntityOptional.isEmpty())
                return ResponseEntity.ok(new BaseResponseDTO("Given device is already exist!", 400));
        }

        // Capturing device details
        advanceCommonUtils.updateAdvanceDeviceDetails(advanceDeviceDTO);

        return ResponseEntity.ok(new BaseResponseDTO("Given device is added successfully", 200));

    }

    @Override
    public ResponseEntity<Object> getSystemInfo(String deviceId) {
        AdvanceDeviceEntity advanceDeviceEntity = advanceDeviceRepository.findByDeviceId(deviceId).get();

       if (advanceDeviceEntity.getSystemInfo() != null && advanceDeviceEntity.getOsVersion().equalsIgnoreCase("advancePB")){
           advanceDeviceEntity.getSystemInfo();

       }
        return ResponseEntity.ok(advanceDeviceEntity.getSystemInfo());


    }

    @Override
    public ResponseEntity<List<AlarmResponseDTO>> getAlarms() {
        List<AdvanceEventEntity> advanceEventEntityList = new ArrayList<>();
        List<AlarmResponseDTO> alarmResponseDTOArrayList = new ArrayList<>(); //using device DTO itself
        Iterable<AdvanceEventEntity> alarmEntityIterable = alarmRepository.findAll();

        alarmEntityIterable.forEach(advanceEventEntityList::add);
        advanceEventEntityList.sort(Comparator.comparing(AdvanceEventEntity::getCreatedDate).reversed());
        advanceEventEntityList = advanceEventEntityList.stream().limit(20).collect(Collectors.toList());

        advanceEventEntityList.forEach(eventEntity -> alarmResponseDTOArrayList.add(new AlarmResponseDTO(eventEntity)));
        return ResponseEntity.ok(alarmResponseDTOArrayList);
    }

    @Override
    public ResponseEntity<Object> getSystemStatus(String deviceId) {
        AdvanceDeviceEntity advanceDeviceEntity = advanceDeviceRepository.findByDeviceId(deviceId).get();

        if (advanceDeviceEntity.getSystemStatus() != null && advanceDeviceEntity.getOsVersion().equalsIgnoreCase("advancePB")){
            advanceDeviceEntity.getSystemStatus();

        }
        return ResponseEntity.ok(advanceDeviceEntity.getSystemStatus());

    }

    @Override
    public ResponseEntity<Object> getInterfaceConfig(String deviceId) {
        AdvanceDeviceEntity advanceDeviceEntity = advanceDeviceRepository.findByDeviceId(deviceId).get();

        if (advanceDeviceEntity.getInterfaceConfig() != null && advanceDeviceEntity.getOsVersion().equalsIgnoreCase("advancePB")){
            advanceDeviceEntity.getInterfaceConfig();

        }
        return ResponseEntity.ok(advanceDeviceEntity.getInterfaceConfig());

    }

    @Override
    public ResponseEntity<Object> getInterfaceStat(String deviceId) {
        AdvanceDeviceEntity advanceDeviceEntity = advanceDeviceRepository.findByDeviceId(deviceId).get();

        if (advanceDeviceEntity.getInterfaceStat() != null && advanceDeviceEntity.getOsVersion().equalsIgnoreCase("advancePB")){
            advanceDeviceEntity.getInterfaceStat();

        }
        return ResponseEntity.ok(advanceDeviceEntity.getInterfaceStat());

    }

    @Override
    public ResponseEntity<Object> getInterfaceStatus(String deviceId) {
        AdvanceDeviceEntity advanceDeviceEntity = advanceDeviceRepository.findByDeviceId(deviceId).get();

        if (advanceDeviceEntity.getInterfaceStatus() != null && advanceDeviceEntity.getOsVersion().equalsIgnoreCase("advancePB")){
            advanceDeviceEntity.getInterfaceStatus();

        }
        return ResponseEntity.ok(advanceDeviceEntity.getInterfaceStatus());

    }

}
