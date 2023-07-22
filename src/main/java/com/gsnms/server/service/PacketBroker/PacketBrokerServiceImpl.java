package com.gsnms.server.service.PacketBroker;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.gsnms.server.dto.*;
import com.gsnms.server.entity.MapEntity;
import com.gsnms.server.entity.PacketBrokerCoordinatesEntity;
import com.gsnms.server.entity.PortChannelEntity;
import com.gsnms.server.entity.RuleEntity;
import com.gsnms.server.repository.MapRepository;
import com.gsnms.server.repository.PacketBrokerRepository;
import com.gsnms.server.repository.PortChannelRepository;
import com.gsnms.server.repository.RuleRepository;
import com.gsnms.server.utils.CommonUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.*;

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

    private static final Logger LOGGER = LoggerFactory.getLogger(PacketBrokerServiceImpl.class);


    @Override
    public ResponseEntity<BaseResponseDTO> setCoordinates(OperationRequestDTO operationRequestDTO) {
        createPacketBrokerCoordinates(operationRequestDTO);
        return ResponseEntity.ok(new BaseResponseDTO("Given coordinates are updated successfully", 200));
    }

    @Override
    public ResponseEntity<Object> getCoordinates(String deviceId) {
        Optional<PacketBrokerCoordinatesEntity> packetBrokerCoordinatesEntityOptional = packetBrokerRepository.findByDeviceId(deviceId);
        List<MapEntity> mapEntityList = mapRepository.findByDeviceId(deviceId);
        PacketBrokerCoordinatesEntity packetBrokerCoordinatesEntity = new PacketBrokerCoordinatesEntity();
        Map<String, String> positionResultMap = new HashMap<>() {{
            put("x", "50");
            put("y", "100");
        }}, positionMap = new HashMap<>();
        PortChannelEntity portChannelEntityList = portChannelRepository.findByDeviceId(deviceId);
        if (packetBrokerCoordinatesEntityOptional.isPresent()) {
            packetBrokerCoordinatesEntity = packetBrokerCoordinatesEntityOptional.get();
            List<Map> nodes = (List<Map>) packetBrokerCoordinatesEntity.getNodes();
            Map<String, String> maxMap = null;
            long maxValue = Long.MIN_VALUE;
            for (Map map : nodes) {
                positionMap = (Map<String, String>) map.get("position");
                String value = CommonUtils.getStringFromNumericValue(String.valueOf(positionMap.get("y")));
                if (Long.parseLong(value) > maxValue) {
                    maxValue = Long.parseLong(value);
                    maxMap = positionMap;
                }
            }

            positionResultMap.put("x", String.valueOf(maxMap.get("x")));
            positionResultMap.put("y", String.valueOf(maxMap.get("y")));
        }
        return ResponseEntity.ok(new PacketBrokerResponseDTO(new XconnectCoordinatesResponseDTO(packetBrokerCoordinatesEntity), mapEntityList, positionResultMap, portChannelEntityList != null ? portChannelEntityList.getPortChannelDTOList() : null));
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
        mapRequest.put("push-vlan", configureMapRequestDTO.getPushVlan());

        String url = "http://" + configureMapRequestDTO.getDeviceId() + ":8090/maps/" + configureMapRequestDTO.getMapId();
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity<String> entity = new HttpEntity<>(toJsonString(mapRequest), headers);
        ResponseEntity<String> response;
        if (configureMapRequestDTO.getIsUpdate())
            response = restTemplate.exchange(url, HttpMethod.PUT, entity, String.class);
//        else
//            response = restTemplate.exchange(url, HttpMethod.POST, entity, String.class);

        String status = "";

        if (!status.contains("errval") && !status.contains("exists")) {
            saveMap(configureMapRequestDTO);
            return ResponseEntity.ok(new BaseResponseDTO("Map is configured successfully", 200));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Error occurred: Map is not configured", 400));
    }

    private void saveMap(ConfigureMapRequestDTO configureMapRequestDTO) {
        Optional<MapEntity>  mapEntityOptional =mapRepository.findByDeviceIdAndMapId(configureMapRequestDTO.getDeviceId(), configureMapRequestDTO.getMapId());
        MapEntity mapEntity = mapEntityOptional.orElseGet(MapEntity::new);
        mapEntity.setMapId(configureMapRequestDTO.getMapId());
        mapEntity.setDeviceId(configureMapRequestDTO.getDeviceId());
        mapEntity.setFrom(configureMapRequestDTO.getFrom());
        mapEntity.setTo(configureMapRequestDTO.getTo());
        mapEntity.setDescription(configureMapRequestDTO.getDescription());
        mapEntity.setPushVlan(configureMapRequestDTO.getPushVlan());
        mapEntity.setIsCLI(false);
        mapRepository.save(mapEntity);
    }

    @Override
    public ResponseEntity<BaseResponseDTO> deleteMap(ConfigureMapRequestDTO configureMapRequestDTO) {
        String url = "http://" + configureMapRequestDTO.getDeviceId() + ":8090/maps/" + configureMapRequestDTO.getMapId();
        ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.DELETE, null, String.class);
        String status = response.getBody();
        if (!status.contains("errval")) {
            return ResponseEntity.ok(new BaseResponseDTO("Map is deleted successfully", 200));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Error occurred: Map is not deleted", 400));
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
        Map<String, String> map = new HashMap<>();

        Optional.ofNullable(ruleRequestDTO.getAction()).ifPresent(action -> map.put("action", action));
        Optional.ofNullable(ruleRequestDTO.getTtl()).ifPresent(ttl -> map.put("ttl", ttl));
        Optional.ofNullable(ruleRequestDTO.getIpdst()).ifPresent(ipdst -> map.put("dstipv4", ipdst));
        Optional.ofNullable(ruleRequestDTO.getProtocol()).ifPresent(protocol -> map.put("protocol", protocol));
//        Optional.ofNullable(ruleRequestDTO.getCounters()).ifPresent(counters -> map.put("stats", counters));
        Optional.ofNullable(ruleRequestDTO.getPriority()).ifPresent(priority -> map.put("priority", priority));
        Optional.ofNullable(ruleRequestDTO.getDeviceId()).ifPresent(deviceId -> map.put("deviceId", deviceId));
        Optional.ofNullable(ruleRequestDTO.getMapId()).ifPresent(mapId -> map.put("mapId", mapId));
        Optional.ofNullable(ruleRequestDTO.getRuleId()).ifPresent(ruleId -> map.put("ruleId", ruleId));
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


        String url = "http://" + ruleRequestDTO.getDeviceId() + ":8090/rules/" + ruleRequestDTO.getMapId() + "/" + ruleRequestDTO.getRuleId();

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
            RuleEntity ruleEntity = ruleRequestDTO.getIsUpdate() ? ruleRepository.findByDeviceIdAndMapIdAndRuleId(ruleRequestDTO.getDeviceId(), ruleRequestDTO.getMapId(), ruleRequestDTO.getRuleId()) : new RuleEntity();
            ruleEntity.setDeviceId(ruleRequestDTO.getDeviceId());
            ruleEntity.setMapId(ruleRequestDTO.getMapId());
            ruleEntity.setRuleId(ruleRequestDTO.getRuleId());
            ruleEntity.setAction(ruleRequestDTO.getAction() != null ? ruleRequestDTO.getAction() : null);
            ruleEntity.setIpdst(ruleRequestDTO.getIpdst() != null ? ruleRequestDTO.getIpdst() : null);
            ruleEntity.setPriority(ruleRequestDTO.getPriority() != null ? ruleRequestDTO.getPriority() : null);
            ruleEntity.setCounters(ruleRequestDTO.getCounters() != null ? ruleRequestDTO.getCounters() : null);
            ruleEntity.setTtl(ruleRequestDTO.getTtl() != null ? ruleRequestDTO.getTtl() : null);
            ruleEntity.setProtocol(ruleRequestDTO.getProtocol() != null ? ruleRequestDTO.getProtocol() : null);
            ruleEntity.setStats(ruleRequestDTO.getStats() != null ? ruleRequestDTO.getStats() : null);
            ruleEntity.setSrcmac(ruleRequestDTO.getSrcmac() != null ? ruleRequestDTO.getSrcmac() : null);
            ruleEntity.setDestmac(ruleRequestDTO.getDestmac() != null ? ruleRequestDTO.getDestmac() : null);
            ruleEntity.setEthertype(ruleRequestDTO.getEthertype() != null ? ruleRequestDTO.getEthertype() : null);
            ruleEntity.setIpsrc(ruleRequestDTO.getIpsrc() != null ? ruleRequestDTO.getIpsrc() : null);
            ruleEntity.setSrcipv6(ruleRequestDTO.getSrcipv6() != null ? ruleRequestDTO.getSrcipv6() : null);
            ruleEntity.setSmask(ruleRequestDTO.getSmask() != null ? ruleRequestDTO.getSmask() : null);
            ruleEntity.setDstipv6(ruleRequestDTO.getDstipv6() != null ? ruleRequestDTO.getDstipv6() : null);
            ruleEntity.setDmask(ruleRequestDTO.getDmask() != null ? ruleRequestDTO.getDmask() : null);
            ruleEntity.setSrc_l4port(ruleRequestDTO.getSrc_l4port() != null ? ruleRequestDTO.getSrc_l4port() : null);
            ruleEntity.setDst_l4port(ruleRequestDTO.getDst_l4port() != null ? ruleRequestDTO.getDst_l4port() : null);

            ruleRepository.save(ruleEntity);
            return ResponseEntity.ok(new BaseResponseDTO("Rule is configured successfully", 200));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Error occurred: Rule is not configured", 400));
    }

    @Override
    public ResponseEntity<BaseResponseDTO> deleteRule(RuleRequestDTO ruleRequestDTO) {
        String url = "http://" + ruleRequestDTO.getDeviceId() + ":8090/maps/" + ruleRequestDTO.getMapId() + "/rules/" + ruleRequestDTO.getRuleId();
        ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.DELETE, null, String.class);
        String status = response.getBody();
        if (!status.contains("errval")) {
            RuleEntity ruleEntity = ruleRepository.findByDeviceIdAndMapIdAndRuleId(ruleRequestDTO.getDeviceId(), ruleRequestDTO.getMapId(), ruleRequestDTO.getRuleId());
            ruleRepository.delete(ruleEntity);
            return ResponseEntity.ok(new BaseResponseDTO("Rule is deleted successfully", 200));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Error occurred: Rule is not deleted", 400));
    }

    @Override
    public ResponseEntity<Object> getRules(RulesReqDTO rulesReqDTO) {
        List<RuleResponseListDTO> ruleResponseListDTO = new ArrayList<>();
        Optional<MapEntity> mapEntityOptional = mapRepository.findByDeviceIdAndMapId(rulesReqDTO.getDeviceId(), rulesReqDTO.getMapId());
        if (mapEntityOptional.isPresent() && mapEntityOptional.get().getIsCLI().equals(true)) {
//            int totalSize = mapEntityOptional.get().getRuleList().size();
            mapEntityOptional.get().getRuleList().forEach(ruleResponseDTO -> {
                ruleResponseListDTO.add(new RuleResponseListDTO(ruleResponseDTO));
            });
//            if (rulesReqDTO.getPageNo() != null) {
//                Comparator<RuleResponseListDTO> ruleIdComparator = rulesReqDTO.getSortBy().equals("ruleId") ? Comparator.comparingInt(ruleResponseDTO -> Integer.parseInt(ruleResponseDTO.getRuleId())) : Comparator.comparingInt(ruleResponseDTO -> Integer.parseInt(ruleResponseDTO.getCounters()));
//                List<RuleResponseListDTO> ruleResponseList = paginateAndSortList(ruleResponseListDTO, rulesReqDTO.getPageNo(), rulesReqDTO.getPageSize(), ruleIdComparator, rulesReqDTO.getSortOrder());
//            }
            //   return ResponseEntity.ok(new RuleListResponseDTO(ruleResponseListDTO, totalSize));
            return ResponseEntity.ok(ruleResponseListDTO);
        }
//        if (rulesReqDTO.getPageNo() != null) {
//            Sort sortBy = null;
//            if (rulesReqDTO.getSortOrder().equals("ASC")) {
//                sortBy = rulesReqDTO.getSortBy().equals("ruleId") ? Sort.by("ruleId").ascending() : Sort.by("counters").ascending();
//            } else if (rulesReqDTO.getSortOrder().equals("DESC")) {
//                sortBy = rulesReqDTO.getSortBy().equals("ruleId") ? Sort.by("ruleId").descending() : Sort.by("counters").descending();
//            } else {
//                throw new IllegalArgumentException("Invalid sort value: " + rulesReqDTO.getSortBy());
//            }
//
//            Pageable paging = PageRequest.of(rulesReqDTO.getPageNo() - 1, rulesReqDTO.getPageSize(), sortBy);
//                Page<RuleEntity> ruleEntityList = ruleRepository.findByDeviceIdAndMapId(rulesReqDTO.getDeviceId(), rulesReqDTO.getMapId(), paging);
//        }
        List<RuleEntity> ruleEntityList = ruleRepository.findByDeviceIdAndMapId(rulesReqDTO.getDeviceId(), rulesReqDTO.getMapId());
//        int totalSize = Math.toIntExact(ruleEntityList.size());
        ruleEntityList.forEach(ruleEntity -> {
            ruleResponseListDTO.add(new RuleResponseListDTO(ruleEntity));
        });
//         return ResponseEntity.ok(new RuleListResponseDTO(ruleResponseListDTO, totalSize));
        return ResponseEntity.ok(ruleResponseListDTO);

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
        Optional<MapEntity> mapEntityOptional = mapRepository.findByDeviceIdAndMapId(rulesReqDTO.getDeviceId(), rulesReqDTO.getMapId());
        if (mapEntityOptional.isPresent()) {
            return ResponseEntity.ok(mapEntityOptional.get().getRuleList().stream().filter(rule -> rule.getRuleId().equals(rulesReqDTO.getRuleId()))
                    .findFirst().orElse(new RuleResponseDTO()));
        }
        Optional<RuleEntity> ruleEntity = Optional.ofNullable(ruleRepository.findByDeviceIdAndMapIdAndRuleId(rulesReqDTO.getDeviceId(), rulesReqDTO.getMapId(), rulesReqDTO.getRuleId()));
        if (ruleEntity.isPresent()) {
            RuleEntity rule = ruleEntity.get();
            return ResponseEntity.ok(new RuleResponseListDTO(rule));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Given rule is not found", 400));
    }

    @Override
    public ResponseEntity<BaseResponseDTO> configurePortChannel(PortChannelDTO portChannelDTO) {
        Map<String, String> map = new HashMap<>();
        Optional.ofNullable(portChannelDTO.getEthernet()).ifPresent(ethernetValue -> map.put("member_ports", ethernetValue));
        Optional.ofNullable(portChannelDTO.getAdmin_status()).ifPresent(admin_status -> map.put("admin_status", admin_status));

        String url = "http://" + portChannelDTO.getDeviceId() + ":8090/channelgroup/" + portChannelDTO.getPortId();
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
            return ResponseEntity.ok(new BaseResponseDTO("PortChannel is configured successfully", 200));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Error occurred: PortChannel is not configured", 400));
    }

    @Override
    public ResponseEntity<BaseResponseDTO> deletePortChannel(PortChannelDTO portChannelDTO) {
        String url = "http://" + portChannelDTO.getDeviceId() + ":8090/channelgroup/" + portChannelDTO.getPortId();
        ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.DELETE, null, String.class);
        String status = response.getBody();
        if (!status.contains("errval")) {
            return ResponseEntity.ok(new BaseResponseDTO("PortChannel is deleted successfully", 200));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Error occurred: PortChannel is not deleted", 400));
    }

    @Override
    public ResponseEntity<BaseResponseDTO> deletePortChannelAll(PortChannelDTO portChannelDTO) {
        String url = "http://" + portChannelDTO.getDeviceId() + ":8090/channelgroup/" + portChannelDTO.getPortId() + "/all";
        ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.DELETE, null, String.class);
        String status = response.getBody();
        if (!status.contains("errval")) {
            return ResponseEntity.ok(new BaseResponseDTO("PortChannel is deleted successfully", 200));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Error occurred: PortChannel is not deleted", 400));
    }
}
