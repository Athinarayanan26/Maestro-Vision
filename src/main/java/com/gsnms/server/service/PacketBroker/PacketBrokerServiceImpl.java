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
import com.gsnms.server.utils.ObjectToDtoConverter;
import org.checkerframework.checker.units.qual.A;
import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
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

    @Override
    public ResponseEntity<BaseResponseDTO> setCoordinates(OperationRequestDTO operationRequestDTO) {
        createPacketBrokerCoordinates(operationRequestDTO);
        return ResponseEntity.ok(new BaseResponseDTO("Given coordinates are updated successfully", 200));
    }

    @Override
    public ResponseEntity<Object> getCoordinates(String deviceId) {
        Optional<PacketBrokerCoordinatesEntity> packetBrokerCoordinatesEntityOptional = packetBrokerRepository.findByDeviceId(deviceId);
<<<<<<< Updated upstream
        List<MapEntity> mapEntityList = mapRepository.findByDeviceId(deviceId);
        PacketBrokerCoordinatesEntity packetBrokerCoordinatesEntity = new PacketBrokerCoordinatesEntity();
        Map<String, String> positionMap = new HashMap<>(), positionIMap = new HashMap<>(), positionJMap = new HashMap<>();
        String x = "", y = "";
        if (packetBrokerCoordinatesEntityOptional.isPresent()) {
            packetBrokerCoordinatesEntity = packetBrokerCoordinatesEntityOptional.get();
            List<Map> nodes = (List<Map>) packetBrokerCoordinatesEntity.getNodes();
            for (int i = 0; i < nodes.size() - 1; i++) {
                for (int j = i + 1; j < nodes.size(); j++) {
                    positionIMap = (Map<String, String>) nodes.get(i).get("position");
                    positionJMap = (Map<String, String>) nodes.get(j).get("position");

                    String xIValue = CommonUtils.getStringFromNumericValue(String.valueOf(positionIMap.get("x")));
                    String yIValue = CommonUtils.getStringFromNumericValue(String.valueOf(positionIMap.get("y")));
                    String xJValue = CommonUtils.getStringFromNumericValue(String.valueOf(positionJMap.get("x")));
                    String yJValue = CommonUtils.getStringFromNumericValue(String.valueOf(positionJMap.get("y")));
                    if (Long.parseLong(xIValue) < Long.parseLong(xJValue)) {
                        x = xJValue;
                        y = yJValue;
                    } else {
                        x = xIValue;
                        y = yIValue;
                    }
                }
            }
            positionMap.put("x", x);
            positionMap.put("y", y);
        }
        return ResponseEntity.ok(new PacketBrokerResponseDTO(new XconnectCoordinatesResponseDTO(packetBrokerCoordinatesEntity), mapEntityList, positionMap));
=======
        List<MapEntity> mapEntityList = new ArrayList<>();
                //mapRepository.findByDeviceId(deviceId);
        PortChannelEntity portChannelEntityList = portChannelRepository.findByDeviceId(deviceId);
        PacketBrokerCoordinatesEntity packetBrokerCoordinatesEntity = packetBrokerCoordinatesEntityOptional.isPresent() ? packetBrokerCoordinatesEntityOptional.get() : new PacketBrokerCoordinatesEntity(deviceId);
        return ResponseEntity.ok(new PacketBrokerResponseDTO(new XconnectCoordinatesResponseDTO(packetBrokerCoordinatesEntity), mapEntityList,portChannelEntityList.getPortChannelDTOList()));
>>>>>>> Stashed changes
    }

    private void createPacketBrokerCoordinates(OperationRequestDTO operationRequestDTO) {
        Optional<PacketBrokerCoordinatesEntity> packetBrokerCoordinatesEntityOptional = packetBrokerRepository.findByDeviceId(operationRequestDTO.getDeviceId());

        PacketBrokerCoordinatesEntity packetBrokerCoordinatesEntity = packetBrokerCoordinatesEntityOptional.isPresent() ? packetBrokerCoordinatesEntityOptional.get() : new PacketBrokerCoordinatesEntity();

        packetBrokerCoordinatesEntity.setDeviceId(operationRequestDTO.getDeviceId());
        packetBrokerCoordinatesEntity.setLinks(operationRequestDTO.getLinks());
        packetBrokerCoordinatesEntity.setNodes(operationRequestDTO.getNodes());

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
        else
            response = restTemplate.exchange(url, HttpMethod.POST, entity, String.class);

        String status = response.getBody();

        if (!status.contains("errval") && !status.contains("exists")) {
            return ResponseEntity.ok(new BaseResponseDTO("Map is configured successfully", 200));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Error occurred: Map is not configured", 400));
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
        Optional.ofNullable(ruleRequestDTO.getIpdst()).ifPresent(ipdst -> map.put("ipdst", ipdst));
        Optional.ofNullable(ruleRequestDTO.getProtocol()).ifPresent(protocol -> map.put("protocol", protocol));
        Optional.ofNullable(ruleRequestDTO.getCounters()).ifPresent(counters -> map.put("counters", counters));
        Optional.ofNullable(ruleRequestDTO.getPriority()).ifPresent(priority -> map.put("priority", priority));
        Optional.ofNullable(ruleRequestDTO.getDeviceId()).ifPresent(deviceId -> map.put("deviceId", deviceId));
        Optional.ofNullable(ruleRequestDTO.getMapId()).ifPresent(mapId -> map.put("mapId", mapId));
        Optional.ofNullable(ruleRequestDTO.getRuleId()).ifPresent(ruleId -> map.put("ruleId", ruleId));
        Optional.ofNullable(ruleRequestDTO.getStats()).ifPresent(stats -> map.put("stats", stats));
        Optional.ofNullable(ruleRequestDTO.getSrcmac()).ifPresent(srcmac -> map.put("srcmac", srcmac));
        Optional.ofNullable(ruleRequestDTO.getDestmac()).ifPresent(destmac -> map.put("destmac", destmac));
        Optional.ofNullable(ruleRequestDTO.getEthertype()).ifPresent(ethertype -> map.put("ethertype", ethertype));
        Optional.ofNullable(ruleRequestDTO.getIpsrc()).ifPresent(ipsrc -> map.put("ipsrc", ipsrc));
        Optional.ofNullable(ruleRequestDTO.getSrcipv6()).ifPresent(srcipv6 -> map.put("srcipv6", srcipv6));
        Optional.ofNullable(ruleRequestDTO.getSmask()).ifPresent(smask -> map.put("smask", smask));
        Optional.ofNullable(ruleRequestDTO.getDstipv6()).ifPresent(dstipv6 -> map.put("dstipv6", dstipv6));
        Optional.ofNullable(ruleRequestDTO.getDmask()).ifPresent(dmask -> map.put("dmask", dmask));
        Optional.ofNullable(ruleRequestDTO.getSrc_l4port()).ifPresent(src_l4port -> map.put("src_l4port", src_l4port));
        Optional.ofNullable(ruleRequestDTO.getDst_l4port()).ifPresent(dst_l4port -> map.put("dst_l4port", dst_l4port));


        String url = "http://" + ruleRequestDTO.getDeviceId() + ":8090/rules/" + ruleRequestDTO.getMapId() + "/" + ruleRequestDTO.getRuleId();

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity<String> entity = new HttpEntity<>(toJsonString(map), headers);
        ResponseEntity<String> response;
        if (ruleRequestDTO.getIsUpdate())
            response = restTemplate.exchange(url, HttpMethod.PUT, entity, String.class);
        else
            response = restTemplate.exchange(url, HttpMethod.POST, entity, String.class);
        String status = response.getBody();

        if (!status.contains("errval")) {
            RuleEntity ruleEntity = ruleRequestDTO.getIsUpdate() ? ruleRepository.findByDeviceIdAndMapIdAndRuleId(ruleRequestDTO.getDeviceId(), ruleRequestDTO.getMapId(), ruleRequestDTO.getRuleId()) : new RuleEntity();
            ruleEntity.setDeviceId(ruleRequestDTO.getDeviceId());
            ruleEntity.setMapId(ruleRequestDTO.getMapId());
            ruleEntity.setRuleId(ruleRequestDTO.getRuleId());
            ruleEntity.setAction(ruleRequestDTO.getAction());
            ruleEntity.setIpdst(ruleRequestDTO.getIpdst());
            ruleEntity.setPriority(ruleRequestDTO.getPriority());
            ruleEntity.setCounters(ruleRequestDTO.getCounters());
            ruleEntity.setTtl(ruleRequestDTO.getTtl());
            ruleEntity.setProtocol(ruleRequestDTO.getProtocol());
            ruleEntity.setStats(ruleRequestDTO.getStats());
            ruleEntity.setSrcmac(ruleRequestDTO.getSrcmac());
            ruleEntity.setDestmac(ruleRequestDTO.getDestmac());
            ruleEntity.setEthertype(ruleRequestDTO.getEthertype());
            ruleEntity.setIpsrc(ruleRequestDTO.getIpsrc());
            ruleEntity.setSrcipv6(ruleRequestDTO.getSrcipv6());
            ruleEntity.setSmask(ruleRequestDTO.getSmask());
            ruleEntity.setDstipv6(ruleRequestDTO.getDstipv6());
            ruleEntity.setDmask(ruleRequestDTO.getDmask());
            ruleEntity.setSrc_l4port(ruleRequestDTO.getSrc_l4port());
            ruleEntity.setDst_l4port(ruleRequestDTO.getDst_l4port());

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
        List<RuleResponseListDTO> ruleResponseDTOList = new ArrayList<>();
        Optional<MapEntity> mapEntityOptional = mapRepository.findByDeviceIdAndMapId(rulesReqDTO.getDeviceId(), rulesReqDTO.getMapId());
        if (mapEntityOptional.isPresent()) {
            return ResponseEntity.ok(mapEntityOptional.get().getRuleList());
        }
        List<RuleEntity> ruleEntityList = ruleRepository.findByDeviceIdAndMapId(rulesReqDTO.getDeviceId(), rulesReqDTO.getMapId());
        ruleEntityList.forEach(ruleEntity -> {
            ruleResponseDTOList.add(new RuleResponseListDTO(ruleEntity));
        });
        return ResponseEntity.ok(ruleResponseDTOList);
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
