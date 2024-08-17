package com.gsnms.server.service.advancePacketBroker;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.gsnms.server.ServerApplication;
import com.gsnms.server.dto.AlarmResponseDTO;
import com.gsnms.server.dto.BaseResponseDTO;
import com.gsnms.server.dto.PaginationDTO;
import com.gsnms.server.dto.advancePacketBroker.*;
import com.gsnms.server.entity.advance.AdvanceDeviceEntity;
import com.gsnms.server.entity.advance.AdvanceEventEntity;
import com.gsnms.server.entity.advance.SystemEntity;
import com.gsnms.server.repository.advance.*;
import com.gsnms.server.utils.AdvanceCommonUtils;
import com.gsnms.server.utils.MapRequestUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestTemplate;

import java.io.IOException;
import java.util.*;
import java.util.concurrent.ExecutionException;
import java.util.stream.Collectors;

import static org.springframework.data.domain.Sort.by;

@Service
public class AdvancePackerBrokerServiceImpl implements AdvancePackerBrokerService {
    private static final Logger LOGGER = LoggerFactory.getLogger(AdvancePackerBrokerServiceImpl.class);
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
    @Autowired
    private ServerApplication serverApplication;
    @Autowired
    private MapRequestUtils mapRequestUtils;
    @Autowired
    private SystemRepository systemRepository;


    public static String toJsonString(Map<String, Object> map) {
        try {
            ObjectMapper objectMapper = new ObjectMapper();
            return objectMapper.writeValueAsString(map);
        } catch (JsonProcessingException e) {
            e.printStackTrace();
            throw new RuntimeException("Error converting map to JSON string", e);
//            return null;
        }
    }

    private static Map<String, Object> getInterfaceConfig(ConfigureSflowConfigInterfaceDTO sflowConfigDTO) {
        Map<String, Object> mapRequest = new HashMap<>();
        mapRequest.put("sflow_counters_enable", sflowConfigDTO.getSflow_counters_enable());
        mapRequest.put("sflow_counters_expanded_enable", sflowConfigDTO.getSflow_counters_expanded_enable());
        mapRequest.put("sflow_counters_interval", sflowConfigDTO.getSflow_counters_interval());
        mapRequest.put("sflow_flow_enable", sflowConfigDTO.getSflow_flow_enable());  // Add the src_ip to the mapRequest

        mapRequest.put("sflow_flow_expanded_enable", sflowConfigDTO.getSflow_flow_expanded_enable());
        mapRequest.put("sflow_if_counters_enable", sflowConfigDTO.getSflow_if_counters_enable());
//        mapRequest.put("sflow_sample_direction", sflowConfigDTO.getSflow_sample_direction());
//        mapRequest.put("sflow_sample_mode", sflowConfigDTO.getSflow_sample_mode());  // Add the src_ip to the mapRequest

        mapRequest.put("sflow_sample_rate_max", sflowConfigDTO.getSflow_sample_rate_max());
        mapRequest.put("sflow_sample_rate_threshold", sflowConfigDTO.getSflow_sample_rate_threshold());
        mapRequest.put("sflow_sampled_ethernet_enable", sflowConfigDTO.getSflow_sampled_ethernet_enable());
        mapRequest.put("sflow_sampled_ipv4_enable", sflowConfigDTO.getSflow_sampled_ipv4_enable());  // Add the src_ip to the mapRequest

        mapRequest.put("sflow_sampled_ipv6_enable", sflowConfigDTO.getSflow_sampled_ipv6_enable());
        mapRequest.put("sflow_sampled_raw_packet_enable", sflowConfigDTO.getSflow_sampled_raw_packet_enable());
        mapRequest.put("sflow_sampled_record_bytes", sflowConfigDTO.getSflow_sampled_record_bytes());
        return mapRequest;
    }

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

//    @Override
//    public ResponseEntity<Object> getSystemInfo(String deviceId) throws ExecutionException, InterruptedException {
//        SystemEntity systemEntity = (SystemEntity) systemRepository.findByDeviceId(deviceId).get();
//
//        if (systemEntity.getInfo() != null && systemEntity.getOsVersion().equalsIgnoreCase("OCTEONTX")) {
//            systemEntity.getInfo();
//
//        }
//        return ResponseEntity.ok(systemEntity.getInfo());
//
//
//    }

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
    public ResponseEntity<AdvanceDevicePagingResponseDTO> fetchDevicesWithPagination(PaginationDTO paginationDTO, boolean isValid) {
        List<AdvanceDevicesListResponseDTO> deviceListResponseDTOList = new ArrayList<>();
        List<String> validOsVerionList = Arrays.asList("sonic", "ocnos", "goldstone", "registered", "OCTEONTX");
        Long reachableCount = 0L, unReachableCount = 0L;
        Sort sortBy = null;
        String sortField = paginationDTO.getSortBy() != null ? paginationDTO.getSortBy() : "deviceId";
        if (paginationDTO.getSortOrder() != null && paginationDTO.getSortBy() != null && !paginationDTO.getSortBy().isEmpty()) {
            if (paginationDTO.getSortOrder().equals("ASC")) {
                sortBy = by(paginationDTO.getSortBy()).ascending();
            } else if (paginationDTO.getSortOrder().equals("DESC")) {
                sortBy = by(paginationDTO.getSortBy()).descending();
            } else {
                sortBy = by(paginationDTO.getSortBy()).ascending();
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
            deviceListResponseDTOList.add(new AdvanceDevicesListResponseDTO(devicesEntity, systemRepository));
            //     }
        });
        return ResponseEntity.ok(new AdvanceDevicePagingResponseDTO(deviceListResponseDTOList, totalSize, reachableCount, unReachableCount));

    }

    @Override
    public ResponseEntity<Object> setSflowConfig(ConfigureSflowConfigDTO configureSflowConfigDTO) {
        ResponseEntity<String> response;
        try {
            Map<String, Object> mapRequest = mapRequestUtils.getConfig(configureSflowConfigDTO);

            String url = "https://" + configureSflowConfigDTO.getDeviceId() + ":2020/rest/v1/sflow/config";
            response = getDeviceConnect(mapRequest, configureSflowConfigDTO.getIsUpdate(), url, configureSflowConfigDTO.getDeviceId());
            String status = response.getBody();
            return ResponseEntity.ok(status);
        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        } catch (Exception e) {
            System.err.println("Unexpected Error: " + e.getMessage());
            throw e;
        }
    }

    @Override
    public ResponseEntity<Object> getLogin(String deviceId) {
        try {
            serverApplication.disableSSLVerification();
            restTemplate.postForObject("https://" + deviceId + ":2020/rest/v1/login?username=admin&password=passok", null, String.class);
            //return "Success Login";
        } catch (Exception e) {
            LOGGER.error("Error while getting Login into device: " + deviceId, e);

        }
        return ResponseEntity.ok(deviceId);
    }

    @Override
    public ResponseEntity<Object> setSflowConfigInterface(ConfigureSflowConfigInterfaceDTO sflowConfigDTO) {
        ResponseEntity<String> response;
        try {
            Map<String, Object> mapRequest = mapRequestUtils.getInterfaceConfig(sflowConfigDTO);

            String url = "https://" + sflowConfigDTO.getDeviceId() + ":2020/rest/v1/sflow/config/" + sflowConfigDTO.getInterfaceId();
            response = getDeviceConnect(mapRequest, sflowConfigDTO.getIsUpdate(), url, sflowConfigDTO.getDeviceId());

        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        }
        return ResponseEntity.ok(response.getBody());
    }

    @Override
    public ResponseEntity<Object> setSflowStatInterface(ConfigSflowStatInterface sflowStatDTO) {
        ResponseEntity<String> response;
        try {
            Map<String, Object> mapRequest = mapRequestUtils.getInterfaceStat(sflowStatDTO);

            String url = "https://" + sflowStatDTO.getDeviceId() + ":2020/rest/v1/sflow/stat/" + sflowStatDTO.getInterfaceId();
            response = getDeviceConnect(mapRequest, sflowStatDTO.getIsUpdate(), url, sflowStatDTO.getDeviceId());

        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        }
        return ResponseEntity.ok(response.getBody());
    }

    @Override
    public ResponseEntity<Object> setNetflowConfig(ConfigureNetflowConfigDTO netflowConfigDTO) {
        ResponseEntity<String> response;
        try {
            Map<String, Object> mapRequest = mapRequestUtils.getNetflowConfig(netflowConfigDTO);

            String url = "https://" + netflowConfigDTO.getDeviceId() + ":2020/rest/v1/netflow/config";
            response = getDeviceConnect(mapRequest, netflowConfigDTO.getIsUpdate(), url, netflowConfigDTO.getDeviceId());

        } catch (HttpClientErrorException e) {
            System.err.println("HTTP Error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
            throw e;
        }
        return ResponseEntity.ok(response.getBody());
    }


    private ResponseEntity<String> getDeviceConnect(Map<String, Object> mapRequest, Boolean isUpdate, String url, String deviceId) {
        ResponseEntity<String> response;

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity<String> entity = new HttpEntity<>(toJsonString(mapRequest), headers);

        System.out.println("=========maprequest=======" + mapRequest);
        System.out.println("=========url=======" + url);
        if (isUpdate != null && isUpdate) {
            String login = advanceCommonUtils.getUserLogin(deviceId);
            System.out.println("======================Login======================" + login);
            response = restTemplate.exchange(url, HttpMethod.PUT, entity, String.class);

        } else {
            response = restTemplate.exchange(url, HttpMethod.POST, entity, String.class);
        }
        return response;
    }


}
