package com.gsnms.server.service.advancePacketBroker;

import com.gsnms.server.dto.AlarmResponseDTO;
import com.gsnms.server.dto.BaseResponseDTO;
import com.gsnms.server.dto.PaginationDTO;
import com.gsnms.server.dto.advancePacketBroker.AdvanceDeviceDTO;
import com.gsnms.server.dto.advancePacketBroker.AdvanceDevicePagingResponseDTO;
import com.gsnms.server.dto.advancePacketBroker.AdvanceDevicesListResponseDTO;
import com.gsnms.server.entity.advance.AdvanceDeviceEntity;
import com.gsnms.server.entity.advance.AdvanceEventEntity;
import com.gsnms.server.entity.advance.NetflowEntity;
import com.gsnms.server.entity.advance.SflowEntity;
import com.gsnms.server.repository.advance.AdvanceAlarmRepository;
import com.gsnms.server.repository.advance.AdvanceDeviceRepository;
import com.gsnms.server.repository.advance.NetflowRepository;
import com.gsnms.server.repository.advance.SflowRepository;
import com.gsnms.server.utils.AdvanceCommonUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.io.IOException;
import java.util.*;
import java.util.stream.Collectors;

import static org.springframework.data.domain.Sort.by;

@Service
public class AdvancePackerBrokerServiceImpl implements AdvancePackerBrokerService {
    @Autowired
    private AdvanceCommonUtils advanceCommonUtils;

    @Autowired
    private RestTemplate restTemplate;

    @Autowired
    private AdvanceDeviceRepository advanceDeviceRepository;

    @Autowired
    private NetflowRepository netflowRepository;

    @Autowired
    private SflowRepository sflowRepository;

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

        if (advanceDeviceEntity.getSystemInfo() != null && advanceDeviceEntity.getOsVersion().equalsIgnoreCase("OCTEONTX")) {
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

        if (advanceDeviceEntity.getSystemStatus() != null && advanceDeviceEntity.getOsVersion().equalsIgnoreCase("OCTEONTX")) {
            advanceDeviceEntity.getSystemStatus();

        }
        return ResponseEntity.ok(advanceDeviceEntity.getSystemStatus());

    }

    @Override
    public ResponseEntity<Object> getInterfaceConfig(String deviceId) {
        AdvanceDeviceEntity advanceDeviceEntity = advanceDeviceRepository.findByDeviceId(deviceId).get();

        if (advanceDeviceEntity.getInterfaceConfig() != null && advanceDeviceEntity.getOsVersion().equalsIgnoreCase("OCTEONTX")) {
            advanceDeviceEntity.getInterfaceConfig();

        }
        return ResponseEntity.ok(advanceDeviceEntity.getInterfaceConfig());

    }

    @Override
    public ResponseEntity<Object> getInterfaceStat(String deviceId) {
        AdvanceDeviceEntity advanceDeviceEntity = advanceDeviceRepository.findByDeviceId(deviceId).get();

        if (advanceDeviceEntity.getInterfaceStat() != null && advanceDeviceEntity.getOsVersion().equalsIgnoreCase("OCTEONTX")) {
            advanceDeviceEntity.getInterfaceStat();

        }
        return ResponseEntity.ok(advanceDeviceEntity.getInterfaceStat());

    }

    @Override
    public ResponseEntity<Object> getInterfaceStatus(String deviceId) {
        AdvanceDeviceEntity advanceDeviceEntity = advanceDeviceRepository.findByDeviceId(deviceId).get();

        if (advanceDeviceEntity.getInterfaceStatus() != null && advanceDeviceEntity.getOsVersion().equalsIgnoreCase("OCTEONTX")) {
            advanceDeviceEntity.getInterfaceStatus();

        }
        return ResponseEntity.ok(advanceDeviceEntity.getInterfaceStatus());

    }

    @Override
    public ResponseEntity<Object> getNetflowConfig(String deviceId) {
        NetflowEntity netflowEntity = netflowRepository.findByDeviceId(deviceId).get();

        if (netflowEntity.getNetflowConfig() != null) {
            netflowEntity.getNetflowConfig();

        }
        return ResponseEntity.ok(netflowEntity.getNetflowConfig());

    }

    @Override
    public ResponseEntity<Object> getNetflowStat(String deviceId) {
        NetflowEntity netflowEntity = netflowRepository.findByDeviceId(deviceId).get();

        if (netflowEntity.getNetflowStat() != null) {
            netflowEntity.getNetflowStat();

        }
        return ResponseEntity.ok(netflowEntity.getNetflowStat());

    }

    @Override
    public ResponseEntity<AdvanceDevicePagingResponseDTO> fetchDevicesWithPagination(PaginationDTO paginationDTO, boolean isValid) {
        List<AdvanceDevicesListResponseDTO> deviceListResponseDTOList = new ArrayList<>();
        List<String> validOsVerionList = Arrays.asList("sonic", "ocnos", "goldstone", "registered", "OCTEONTX");
        Long reachableCount = 0L, unReachableCount = 0L;
        Sort sortBy = null;
        String sortField = paginationDTO.getSortBy() != null ? paginationDTO.getSortBy() : "deviceId";
        if (paginationDTO.getSortOrder() != null && paginationDTO.getSortBy() != null && !paginationDTO.getSortBy().isEmpty()) {
            if (paginationDTO.getSortOrder().equals("ASC")) {
                sortBy = Sort.by(paginationDTO.getSortBy()).ascending();
            } else if (paginationDTO.getSortOrder().equals("DESC")) {
                sortBy = Sort.by(paginationDTO.getSortBy()).descending();
            } else {
                 sortBy = Sort.by(paginationDTO.getSortBy()).ascending();
            }
        } else
            sortBy = by(sortField).ascending();
        assert sortBy != null;
        Pageable paging = PageRequest.of(paginationDTO.getPageNo() - 1, paginationDTO.getPageSize(), sortBy);
        Page<AdvanceDeviceEntity> devicesEntityList;

        if (paginationDTO.getDeviceId() != null)
            devicesEntityList = advanceDeviceRepository.findByDeviceIdContaining(paginationDTO.getDeviceId(), paging);
        else if (isValid) {
            devicesEntityList = advanceDeviceRepository.findByOsVersionIn(validOsVerionList, paging);
            reachableCount = advanceDeviceRepository.countByOsVersionInAndStatus(validOsVerionList, "Reachable");
            unReachableCount = advanceDeviceRepository.countByOsVersionInAndStatus(validOsVerionList, "Not Reachable");
        } else {
            devicesEntityList = advanceDeviceRepository.findByOsVersionNotIn(validOsVerionList, paging);
            reachableCount = advanceDeviceRepository.countByOsVersionNotInAndStatus(validOsVerionList, "Reachable");
            unReachableCount = advanceDeviceRepository.countByOsVersionNotInAndStatus(validOsVerionList, "Not Reachable");
        }

        int totalSize = Math.toIntExact(devicesEntityList.getTotalElements());

//        Iterable<DevicesEntity> devicesEntityIterable = deviceRepository.findAll();
        devicesEntityList.forEach(devicesEntity -> {
            //     if (!devicesEntity.getStatus().equals("Not Reachable")) {
            deviceListResponseDTOList.add(new AdvanceDevicesListResponseDTO(devicesEntity));
            //     }
        });
        return ResponseEntity.ok(new AdvanceDevicePagingResponseDTO(deviceListResponseDTOList, totalSize, reachableCount, unReachableCount));

    }

    @Override
    public ResponseEntity<Object> getSflowConfig(String deviceId) {
        SflowEntity sflow = sflowRepository.findByDeviceId(deviceId).get();

        if (sflow.getSflowConfig() != null) {
            sflow.getSflowConfig();

        }
        return ResponseEntity.ok(sflow.getSflowConfig());
    }

    @Override
    public ResponseEntity<Object> getSflowStat(String deviceId) {
        SflowEntity sflow = sflowRepository.findByDeviceId(deviceId).get();

        if (sflow.getSflowStat() != null) {
            sflow.getSflowStat();

        }
        return ResponseEntity.ok(sflow.getSflowStat());
    }

}
