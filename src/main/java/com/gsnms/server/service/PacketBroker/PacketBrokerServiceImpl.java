package com.gsnms.server.service.PacketBroker;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.gsnms.server.dto.*;
import com.gsnms.server.entity.*;
import com.gsnms.server.enums.EventDescriptionType;
import com.gsnms.server.enums.EventType;
import com.gsnms.server.exception.BadRequestException;
import com.gsnms.server.repository.*;
import com.gsnms.server.security.AuthUtil;
import com.gsnms.server.service.common.CommonService;
import com.gsnms.server.utils.AppUtils;
import com.gsnms.server.utils.CommonUtils;
import com.gsnms.server.utils.EventLogger;
import org.apache.tomcat.util.digester.Rule;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.*;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class PacketBrokerServiceImpl implements PacketBrokerService {

    @Autowired
    private PacketBrokerRepository packetBrokerRepository;

    @Autowired
    private RestTemplate restTemplate;

    @Autowired
    private MapRepository mapRepository;

    @Autowired
    private RuleRepository ruleRepository;

    @Autowired
    private PortChannelRepository portChannelRepository;

    @Autowired
    private CommonService commonService;

    @Autowired
    private DeviceRepository deviceRepository;

    @Autowired
    private EventLogger eventLogger;

    private static final Logger LOGGER = LoggerFactory.getLogger(PacketBrokerServiceImpl.class);

    @Override
    public ResponseEntity<BaseResponseDTO> setCoordinates(OperationRequestDTO operationRequestDTO) {
        createPacketBrokerCoordinates(operationRequestDTO);
        return ResponseEntity.ok(new BaseResponseDTO("Given coordinates are updated successfully", 200));
    }

    private void createPacketBrokerCoordinates(OperationRequestDTO operationRequestDTO) {
        Optional<PacketBrokerCoordinatesEntity> packetBrokerCoordinatesEntityOptional = packetBrokerRepository.findByDeviceId(operationRequestDTO.getDeviceId());

        PacketBrokerCoordinatesEntity packetBrokerCoordinatesEntity = packetBrokerCoordinatesEntityOptional.isPresent() ? packetBrokerCoordinatesEntityOptional.get() : new PacketBrokerCoordinatesEntity();

        packetBrokerCoordinatesEntity.setDeviceId(operationRequestDTO.getDeviceId());
        packetBrokerCoordinatesEntity.setLinks(operationRequestDTO.getLinks());
        packetBrokerCoordinatesEntity.setNodes(operationRequestDTO.getNodes());
        packetBrokerCoordinatesEntity.setMapList(operationRequestDTO.getMapList() != null ? operationRequestDTO.getMapList() : new ArrayList<>());

        packetBrokerRepository.save(packetBrokerCoordinatesEntity);
    }

    @Override
    public ResponseEntity<BaseResponseDTO> configureMap(ConfigureMapRequestDTO configureMapRequestDTO) {
        Map<String, String> mapRequest = new HashMap<>();
        mapRequest.put("from", configureMapRequestDTO.getFrom());
        mapRequest.put("to", configureMapRequestDTO.getTo());
        mapRequest.put("description", configureMapRequestDTO.getDescription());
        //  mapRequest.put("push-vlan", configureMapRequestDTO.getPushVlan());

        String url = "https://" + configureMapRequestDTO.getDeviceId() + ":9898/maps/" + configureMapRequestDTO.getMapId();
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity<String> entity = new HttpEntity<>(toJsonString(mapRequest), headers);
        ResponseEntity<String> response;
        if (configureMapRequestDTO.getIsUpdate() != null && configureMapRequestDTO.getIsUpdate())
            response = restTemplate.exchange(url, HttpMethod.PUT, entity, String.class);
        else
            response = restTemplate.exchange(url, HttpMethod.POST, entity, String.class);

        String status = response.getBody();

        if (!status.contains("errval") && !status.contains("exists")) {
            saveMap(configureMapRequestDTO);

            // Capturing alarms
            if (configureMapRequestDTO.getIsUpdate() != null && configureMapRequestDTO.getIsUpdate())
                //commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.MAP_UPDATE_DESC, AppUtils.MAP_UPDATE_ALARM_TYPE, configureMapRequestDTO.getDeviceId(), status, "200",toJsonString(mapRequest));
                eventLogger.logEvent(configureMapRequestDTO.getDeviceId(), EventType.CONFIGURATION_CHANGE, toJsonString(mapRequest), url, 200,
                    AuthUtil.getCurrentUsername(), EventDescriptionType.CONFIG_UPDATED.format("Map"));

            else
                //commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.MAP_CONFIG_DESC, AppUtils.MAP_CONFIG_ALARM_TYPE, configureMapRequestDTO.getDeviceId(), status, "200",toJsonString(mapRequest));
                eventLogger.logEvent(configureMapRequestDTO.getDeviceId(), EventType.CONFIGURATION_CHANGE, toJsonString(mapRequest), url, 200,
                    AuthUtil.getCurrentUsername(), EventDescriptionType.CONFIG_CREATED.format("Map"));
            return ResponseEntity.ok(new BaseResponseDTO("Map is configured successfully", 200));
        }

        // Capturing alarms
        //commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.MAP_CONFIG_FAIL_DESC, AppUtils.MAP_CONFIG_FAIL_ALARM_TYPE, configureMapRequestDTO.getDeviceId(), status, "400",toJsonString(mapRequest));
        return ResponseEntity.ok(new BaseResponseDTO(response.getBody(), 400));
    }

    private void saveMap(ConfigureMapRequestDTO configureMapRequestDTO) {
        Optional<MapEntity> mapEntityOptional = mapRepository.findByDeviceIdAndMapId(configureMapRequestDTO.getDeviceId(), configureMapRequestDTO.getMapId());
        MapEntity mapEntity = mapEntityOptional.orElseGet(MapEntity::new);
        mapEntity.setMapId(configureMapRequestDTO.getMapId());
        mapEntity.setDeviceId(configureMapRequestDTO.getDeviceId());
        mapEntity.setFrom(configureMapRequestDTO.getFrom());
        mapEntity.setTo(configureMapRequestDTO.getTo());
        mapEntity.setDescription(configureMapRequestDTO.getDescription());
        // mapEntity.setPushVlan(configureMapRequestDTO.getPushVlan());
        mapEntity.setIsCLI(false);
        mapRepository.save(mapEntity);
    }

    @Override
    public ResponseEntity<BaseResponseDTO> deleteMap(ConfigureMapRequestDTO configureMapRequestDTO) {
        String url = "https://" + configureMapRequestDTO.getDeviceId() + ":9898/maps/" + configureMapRequestDTO.getMapId();
        ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.DELETE, null, String.class);
        String status = response.getBody();
        if (!status.contains("errval")) {
            MapEntity mapEntity = mapRepository.findByDeviceIdAndMapId(configureMapRequestDTO.getDeviceId(), configureMapRequestDTO.getMapId()).get();
            mapRepository.delete(mapEntity);

            List<RuleEntity> ruleEntityList = ruleRepository.findByDeviceIdAndMapId(configureMapRequestDTO.getDeviceId(), configureMapRequestDTO.getMapId());
            ruleRepository.deleteAll(ruleEntityList);
            // Capturing alarms
            eventLogger.logEvent(configureMapRequestDTO.getDeviceId(), EventType.CONFIGURATION_CHANGE, null, url, 200,
                    AuthUtil.getCurrentUsername(), EventDescriptionType.CONFIG_DELETED.format("Map"));
            //commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.MAP_DELETE_DESC, AppUtils.MAP_DELETE_ALARM_TYPE, configureMapRequestDTO.getDeviceId(), status, "200", String.valueOf(mapEntity)+" "+String.valueOf(ruleEntityList));
            return ResponseEntity.ok(new BaseResponseDTO("Map is deleted successfully", 200));
        }

        // Capturing alarms
        //commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.MAP_DELETE_FAIL_DESC, AppUtils.MAP_DELETE_FAIL_ALARM_TYPE, configureMapRequestDTO.getDeviceId(), status, "400",String.valueOf("Failed to delete map id"+configureMapRequestDTO.getMapId()));
        return ResponseEntity.ok(new BaseResponseDTO(response.getBody(), 400));
    }

    public static String toJsonString(Map<String, String> map) {
        try {
            ObjectMapper objectMapper = new ObjectMapper();
            return objectMapper.writeValueAsString(map);
        } catch (JsonProcessingException e) {
            e.printStackTrace();
            return null;
        }
    }

    @Override
    public ResponseEntity<BaseResponseDTO> configureRule(RuleRequestDTO ruleRequestDTO) {
        if (ruleRequestDTO.getIsUpdate() != null && Boolean.FALSE.equals(ruleRequestDTO.getIsUpdate())) {
            Optional<RuleEntity> ruleEntityOptional = Optional.ofNullable(ruleRepository.findByDeviceIdAndMapIdAndRuleId(ruleRequestDTO.getDeviceId(), ruleRequestDTO.getMapId(), Long.valueOf(ruleRequestDTO.getRuleId())));
            if (ruleEntityOptional.isPresent())
                return ResponseEntity.ok(new BaseResponseDTO("Rule already exists", 400));
        }

        Map<String, String> map = new HashMap<>();

        Optional.ofNullable(ruleRequestDTO.getAction()).ifPresent(action -> map.put("action", action));
        Optional.ofNullable(ruleRequestDTO.getTtl()).ifPresent(ttl -> map.put("ttl", ttl));
        Optional.ofNullable(ruleRequestDTO.getIpdst()).ifPresent(ipdst -> map.put("dstipv4", ipdst));
        Optional.ofNullable(ruleRequestDTO.getProtocol()).ifPresent(protocol -> map.put("protocol", protocol));
//        Optional.ofNullable(ruleRequestDTO.getCounters()).ifPresent(counters -> map.put("stats", counters));
        Optional.ofNullable(ruleRequestDTO.getPriority()).ifPresent(priority -> map.put("priority", priority));
        //Optional.ofNullable(ruleRequestDTO.getDeviceId()).ifPresent(deviceId -> map.put("deviceId", deviceId));
        //Optional.ofNullable(ruleRequestDTO.getMapId()).ifPresent(mapId -> map.put("mapId", mapId));
        //Optional.ofNullable(ruleRequestDTO.getRuleId()).ifPresent(ruleId -> map.put("ruleId", ruleId));
        Optional.ofNullable(ruleRequestDTO.getStats()).ifPresent(stats -> map.put("stats", stats));
        Optional.ofNullable(ruleRequestDTO.getSrcmac()).ifPresent(srcmac -> map.put("srcmac", srcmac));
        Optional.ofNullable(ruleRequestDTO.getDestmac()).ifPresent(destmac -> map.put("destmac", destmac));
        Optional.ofNullable(ruleRequestDTO.getEthertype()).ifPresent(ethertype -> map.put("ethertype", ethertype));
        Optional.ofNullable(ruleRequestDTO.getIpsrc()).ifPresent(ipsrc -> map.put("srcipv4", ipsrc));
        Optional.ofNullable(ruleRequestDTO.getSrcipv6()).ifPresent(srcipv6 -> map.put("srcipv6", srcipv6));
        Optional.ofNullable(ruleRequestDTO.getSmask()).ifPresent(smask -> map.put("smaskv6", smask));
        Optional.ofNullable(ruleRequestDTO.getDstipv6()).ifPresent(dstipv6 -> map.put("dstipv6", dstipv6));
        Optional.ofNullable(ruleRequestDTO.getDmask()).ifPresent(dmask -> map.put("dmaskv6", dmask));
        Optional.ofNullable(ruleRequestDTO.getSrc_l4port()).ifPresent(src_l4port -> map.put("src_l4port", src_l4port));
        Optional.ofNullable(ruleRequestDTO.getDst_l4port()).ifPresent(dst_l4port -> map.put("dst_l4port", dst_l4port));
        Optional.ofNullable(ruleRequestDTO.getInnervlan()).ifPresent(innervlan -> map.put("innervlan", innervlan));
        Optional.ofNullable(ruleRequestDTO.getOutervlan()).ifPresent(outervlan -> map.put("outervlan", outervlan));
        Optional.ofNullable(ruleRequestDTO.getIsMatchAll()).ifPresent(isMatchAll -> {
                    if (isMatchAll) {
                        map.put("match_all", "true");
                    }
                }
        );

        String url = "https://" + ruleRequestDTO.getDeviceId() + ":9898/rules/" + ruleRequestDTO.getMapId() + "/" + ruleRequestDTO.getRuleId();

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity<String> entity = new HttpEntity<>(toJsonString(map), headers);
        ResponseEntity<String> response;
        if (ruleRequestDTO.getIsUpdate() != null && ruleRequestDTO.getIsUpdate())
            response = restTemplate.exchange(url, HttpMethod.PUT, entity, String.class);
        else
            response = restTemplate.exchange(url, HttpMethod.POST, entity, String.class);
        String status = response.getBody();

        if (!status.contains("errval")) {
            RuleEntity ruleEntity = ruleRequestDTO.getIsUpdate() ? ruleRepository.findByDeviceIdAndMapIdAndRuleId(ruleRequestDTO.getDeviceId(), ruleRequestDTO.getMapId(), Long.valueOf(ruleRequestDTO.getRuleId())) : new RuleEntity();
            ruleRepository.save(RuleRequestDTO.setRule(ruleEntity, ruleRequestDTO));

            // Capturing alarms
            if (ruleRequestDTO.getIsUpdate() != null && ruleRequestDTO.getIsUpdate())
                eventLogger.logEvent(ruleRequestDTO.getDeviceId(), EventType.CONFIGURATION_CHANGE, toJsonString(map), url, 200,
                        AuthUtil.getCurrentUsername(), EventDescriptionType.CONFIG_UPDATED.format("Rule"));
                //commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.RULE_UPDATE_DESC, AppUtils.RULE_UPDATE_ALARM_TYPE, ruleRequestDTO.getDeviceId(), status, "200",String.valueOf(ruleEntity));
            else
                eventLogger.logEvent(ruleRequestDTO.getDeviceId(), EventType.CONFIGURATION_CHANGE, toJsonString(map), url, 200,
                    AuthUtil.getCurrentUsername(), EventDescriptionType.CONFIG_CREATED.format("Rule"));
                //commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.RULE_CONFIG_DESC, AppUtils.RULE_CONFIG_ALARM_TYPE, ruleRequestDTO.getDeviceId(), status, "200",String.valueOf(ruleEntity));
            return ResponseEntity.ok(new BaseResponseDTO("Rule is configured successfully", 200));
        }
        // Capturing alarms
        //commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.RULE_CONFIG_FAIL_DESC, AppUtils.RULE_CONFIG_FAIL_ALARM_TYPE, ruleRequestDTO.getDeviceId(), status, "400",String.valueOf(entity));
        return ResponseEntity.ok(new BaseResponseDTO(response.getBody(), 400));
    }

    @Override
    public ResponseEntity<BaseResponseDTO> deleteRule(RuleRequestDTO ruleRequestDTO) {
        String url = "https://" + ruleRequestDTO.getDeviceId() + ":9898/maps/" + ruleRequestDTO.getMapId() + "/rules/" + ruleRequestDTO.getRuleId();
        ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.DELETE, null, String.class);
        String status = response.getBody();
        if (!status.contains("errval")) {
            RuleEntity ruleEntity = ruleRepository.findByDeviceIdAndMapIdAndRuleId(ruleRequestDTO.getDeviceId(), ruleRequestDTO.getMapId(), Long.valueOf(ruleRequestDTO.getRuleId()));
            ruleRepository.delete(ruleEntity);
            // Capturing alarms
            eventLogger.logEvent(ruleRequestDTO.getDeviceId(), EventType.CONFIGURATION_CHANGE, null, url, 200,
                    AuthUtil.getCurrentUsername(), EventDescriptionType.CONFIG_DELETED.format("Rule"));
            //commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.RULE_DELETE_DESC, AppUtils.RULE_DELETE_ALARM_TYPE, ruleRequestDTO.getDeviceId(), status, "200",String.valueOf(ruleEntity));
            return ResponseEntity.ok(new BaseResponseDTO("Rule is deleted successfully", 200));
        }
        // Capturing alarms
        //commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.RULE_DELETE_FAIL_DESC, AppUtils.RULE_DELETE_FAIL_ALARM_TYPE, ruleRequestDTO.getDeviceId(), status, "400",String.valueOf(ruleRequestDTO.getRuleId()));
        return ResponseEntity.ok(new BaseResponseDTO(response.getBody(), 400));
    }

    @Override
    public ResponseEntity<Object> getRules(RulesReqDTO rulesReqDTO) {
        List<RuleResponseListDTO> ruleResponseListDTO = new ArrayList<>();
        if (rulesReqDTO.getRuleId() != null) {
            RuleEntity ruleEntity = ruleRepository.findByDeviceIdAndMapIdAndRuleId(rulesReqDTO.getDeviceId(), rulesReqDTO.getMapId(), Long.valueOf(rulesReqDTO.getRuleId()));
            if (ruleEntity != null)
                ruleResponseListDTO.add(new RuleResponseListDTO(ruleEntity));
            int totalSize = Math.toIntExact(ruleResponseListDTO.size());
            return ResponseEntity.ok(new RuleListResponseDTO(ruleResponseListDTO, totalSize));
        }
        Sort sortBy = null;
        if (rulesReqDTO.getSortOrder().equals("ASC")) {
            sortBy = rulesReqDTO.getSortBy().equals("ruleId") ? Sort.by("ruleId").ascending() : Sort.by("counters").ascending();
        } else if (rulesReqDTO.getSortOrder().equals("DESC")) {
            sortBy = rulesReqDTO.getSortBy().equals("ruleId") ? Sort.by("ruleId").descending() : Sort.by("counters").descending();
        } else {
            throw new IllegalArgumentException("Invalid sort value: " + rulesReqDTO.getSortBy());
        }

        Pageable paging = PageRequest.of(rulesReqDTO.getPageNo() - 1, rulesReqDTO.getPageSize(), sortBy);
        Page<RuleEntity> ruleEntityList = ruleRepository.findByDeviceIdAndMapId(rulesReqDTO.getDeviceId(), rulesReqDTO.getMapId(), paging);
        int totalSize = Math.toIntExact(ruleEntityList.getTotalElements());
        ruleEntityList.forEach(ruleEntity -> {
            ruleResponseListDTO.add(new RuleResponseListDTO(ruleEntity));
        });
        return ResponseEntity.ok(new RuleListResponseDTO(ruleResponseListDTO, totalSize));
    }

    public List<RuleResponseListDTO> paginateAndSortList(List<RuleResponseListDTO> originalList, int pageNumber, int pageSize, Comparator<RuleResponseListDTO> comparator, String sortBy) {
        int startIndex = (pageNumber - 1) * pageSize;
        int endIndex = Math.min(startIndex + pageSize, originalList.size());
        List<RuleResponseListDTO> sublist = originalList.subList(startIndex, endIndex);
        Collections.sort(sublist, comparator);
        if (!sortBy.equals("ASC")) {
            Collections.reverse(sublist);
        }
        return sublist;
    }

    @Override
    public ResponseEntity<Object> getRulesbyId(RulesReqDTO rulesReqDTO) {
        Optional<RuleEntity> ruleEntity = Optional.ofNullable(ruleRepository.findByDeviceIdAndMapIdAndRuleId(rulesReqDTO.getDeviceId(), rulesReqDTO.getMapId(), Long.valueOf(rulesReqDTO.getRuleId())));
        if (ruleEntity.isPresent()) {
            RuleEntity rule = ruleEntity.get();
            return ResponseEntity.ok(new RuleResponseListDTO(rule));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Given rule is not found", 400));
    }

    @Override
    public ResponseEntity<BaseResponseDTO> configurePortChannel(PortChannelDTO portChannelDTO) {
        Map<String, String> map = new TreeMap<>();
        Optional.ofNullable(portChannelDTO.getAdmin_status()).ifPresent(admin_status -> map.put("admin_status", admin_status));
        Optional.ofNullable(portChannelDTO.getMember_ports()).ifPresent(member_ports -> map.put("member_ports", member_ports));

        String url = "https://" + portChannelDTO.getDeviceId() + ":9898/channelgroup/" + portChannelDTO.getPortId().replace("PortChannel", "");
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity<String> entity = new HttpEntity<>(toJsonString(map), headers);
        ResponseEntity<String> response;
        if (portChannelDTO.getIsUpdate())
            response = restTemplate.exchange(url, HttpMethod.PUT, entity, String.class);
        else
            response = restTemplate.exchange(url, HttpMethod.POST, entity, String.class);

        String status = response.getBody();

        if (!status.contains("errval") && !status.contains("exists")) {
            updatePortchannelList(portChannelDTO);
            eventLogger.logEvent(portChannelDTO.getDeviceId(), EventType.CONFIGURATION_CHANGE, toJsonString(map), url, 200,
                    AuthUtil.getCurrentUsername(), EventDescriptionType.CONFIG_UPDATED.format("PortChannel"));
            return ResponseEntity.ok(new BaseResponseDTO("PortChannel is configured successfully", 200));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Error occurred: PortChannel is not configured", 400));
    }

    @Override
    public ResponseEntity<BaseResponseDTO> deletePortChannel(PortChannelDTO portChannelDTO) {
        String portId = portChannelDTO.getPortId().replace("PortChannel", "");
        String url = "https://" + portChannelDTO.getDeviceId() + ":9898/channelgroup/" + portId + "/all";
        restTemplate.exchange(url, HttpMethod.DELETE, null, String.class);
        url = "https://" + portChannelDTO.getDeviceId() + ":9898/channelgroup/" + portId;
        ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.DELETE, null, String.class);
        String status = response.getBody();
        if (status.contains("errval")) {
            return ResponseEntity.ok(new BaseResponseDTO("Error occurred: PortChannel is not deleted", 400));
        }

        // Updating portchannel list
        updatePortchannelList(portChannelDTO);
        eventLogger.logEvent(portChannelDTO.getDeviceId(), EventType.CONFIGURATION_CHANGE, null, url, 200,
                AuthUtil.getCurrentUsername(), EventDescriptionType.CONFIG_DELETED.format("PortChannel"));
        return ResponseEntity.ok(new BaseResponseDTO("PortChannel is deleted successfully", 200));
    }

    private void updatePortchannelList(PortChannelDTO portChannelDTO) {
        Optional<DevicesEntity> deviceEntity = deviceRepository.findByDeviceId(portChannelDTO.getDeviceId());
        if (deviceEntity.isPresent()) {
            DevicesEntity device = deviceEntity.get();
            List<SonicPortChannelInterfaceList> portChannelList = device.getPortChannelInterfaceList();
            for (SonicPortChannelInterfaceList sonicPortChannelInterface : portChannelList) {
                if (sonicPortChannelInterface.getName().equals(portChannelDTO.getPortId())) {
                    if (portChannelDTO.getIsUpdate() != null && portChannelDTO.getIsUpdate()) {
                        sonicPortChannelInterface.setAdminStatus(portChannelDTO.getAdmin_status());
                    } else {
                        portChannelList.remove(sonicPortChannelInterface);
                    }
                    break;
                }
            }
            device.setPortChannelInterfaceList(portChannelList);
            deviceRepository.save(device);
        }
    }

    @Override
    public ResponseEntity<BaseResponseDTO> deletePortChannelAll(PortChannelDTO portChannelDTO) {
        String url = "https://" + portChannelDTO.getDeviceId() + ":9898/channelgroup/" + portChannelDTO.getPortId();
        ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.DELETE, null, String.class);
        String status = response.getBody();
        if (!status.contains("errval")) {
            eventLogger.logEvent(portChannelDTO.getDeviceId(), EventType.CONFIGURATION_CHANGE, null, url, 200,
                    AuthUtil.getCurrentUsername(), EventDescriptionType.CONFIG_DELETED.format("PortChannel"));
            return ResponseEntity.ok(new BaseResponseDTO("PortChannel is deleted successfully", 200));

        }
        return ResponseEntity.ok(new BaseResponseDTO("Error occurred: PortChannel is not deleted", 400));
    }

    @Override
    public ResponseEntity<Object> getRuleStats(RuleStatsRequestDTO ruleStatsRequestDTO) {
        checkDeviceIsPresent(ruleStatsRequestDTO.getDeviceId());
        List<RuleResponseListDTO> ruleStatsResponseDTOList = new ArrayList<>();
        List<RuleEntity> ruleEntityList = new ArrayList<>();

        if (ruleStatsRequestDTO.getRuleList() != null && !ruleStatsRequestDTO.getRuleList().isEmpty()
                && ruleStatsRequestDTO.getMapId() != null) {
            // To find by deviceId, ruleList, and mapId
            ruleEntityList = ruleRepository.findByDeviceIdAndMapIdAndRuleIdIn(
                    ruleStatsRequestDTO.getDeviceId(),
                    ruleStatsRequestDTO.getMapId(),
                    ruleStatsRequestDTO.getRuleList()
            );
        } else if (ruleStatsRequestDTO.getDeviceId() != null && ruleStatsRequestDTO.getMapId() != null) {
            ruleEntityList = ruleRepository.findByDeviceIdAndMapId(ruleStatsRequestDTO.getDeviceId(), ruleStatsRequestDTO.getMapId());
            ruleEntityList = ruleEntityList.stream()
                    .sorted(Comparator.comparingInt(RuleEntity::getCounters).reversed())
                    .limit(ruleStatsRequestDTO.getCount() != null ? ruleStatsRequestDTO.getCount() : 10)
                    .collect(Collectors.toList());
        }

        ruleEntityList.forEach(rule -> {
            ruleStatsResponseDTOList.add(new RuleResponseListDTO(rule));
        });
        return ResponseEntity.ok(ruleStatsResponseDTOList);
    }

    private void checkDeviceIsPresent(String deviceId) {
        Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(deviceId);
        if (!devicesEntityOptional.isPresent()) {
            throw new BadRequestException("Bad Request: Given device is not found");
        }
    }

    @Override
    public ResponseEntity<Object> clearMapCounters(RulesReqDTO rulesReqDTO) {
        Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(rulesReqDTO.getDeviceId());
        if (devicesEntityOptional.isPresent()) {
            String status = restTemplate.postForObject("https://" + rulesReqDTO.getDeviceId() + ":9898/clearcounters/dpbcounters/" + rulesReqDTO.getMapId(), "", String.class);

            if (status != null && status.contains("errval")) {
                return ResponseEntity.ok(new BaseResponseDTO(status, 400));
            }
            List<RuleEntity> ruleEntityList = ruleRepository.findByDeviceIdAndMapId(rulesReqDTO.getDeviceId(), rulesReqDTO.getMapId());
            ruleEntityList.forEach(rule -> rule.setCounters(0));
            ruleRepository.saveAll(ruleEntityList);
            return ResponseEntity.ok(new BaseResponseDTO("Map counters cleared successfully", 200));
        } else {
            return ResponseEntity.ok(new BaseResponseDTO("Bad Request: Given device is not found", 400));
        }
    }

    @Override
    public ResponseEntity<Object> clearRuleCounters(RulesReqDTO rulesReqDTO) {
        Optional<DevicesEntity> devicesEntityOptional = deviceRepository.findByDeviceId(rulesReqDTO.getDeviceId());
        if (devicesEntityOptional.isPresent()) {
            String status = restTemplate.postForObject("https://" + rulesReqDTO.getDeviceId() + ":9898//clearcounters/dpbcounters/" + rulesReqDTO.getMapId() + "/" + rulesReqDTO.getRuleId(), "", String.class);

            if (status != null && status.contains("errval")) {
                return ResponseEntity.ok(new BaseResponseDTO(status, 400));
            }
            RuleEntity ruleEntityOptional = ruleRepository.findByDeviceIdAndMapIdAndRuleId(rulesReqDTO.getDeviceId(), rulesReqDTO.getMapId(), Long.valueOf(rulesReqDTO.getRuleId()));
            if (ruleEntityOptional != null) {
                ruleEntityOptional.setCounters(0);
                ruleRepository.save(ruleEntityOptional);
            }
            return ResponseEntity.ok(new BaseResponseDTO("Rule counters cleared successfully", 200));
        } else {
            return ResponseEntity.ok(new BaseResponseDTO("Bad Request: Given device is not found", 400));
        }
    }
}
