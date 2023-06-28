package com.gsnms.server.service.PacketBroker;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.gsnms.server.dto.*;
import com.gsnms.server.entity.PacketBrokerCoordinatesEntity;
import com.gsnms.server.entity.PacketBrokerMapEntity;
import com.gsnms.server.entity.RuleEntity;
import com.gsnms.server.entity.XConnectCoordinatesEntity;
import com.gsnms.server.repository.PacketBrokerMapEntityRepository;
import com.gsnms.server.repository.PacketBrokerRepository;
import com.gsnms.server.repository.RuleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@Service
public class PacketBrokerServiceImpl implements PacketBrokerService {

    @Autowired
    private PacketBrokerRepository packetBrokerRepository;

    @Autowired
    private RestTemplate restTemplate;

    @Autowired
    private PacketBrokerMapEntityRepository packetBrokerMapEntityRepository;

    @Autowired
    private RuleRepository ruleRepository;

    @Override
    public ResponseEntity<BaseResponseDTO> setCoordinates(OperationRequestDTO operationRequestDTO) {
        createPacketBrokerCoordinates(operationRequestDTO);
        return ResponseEntity.ok(new BaseResponseDTO("Given coordinates are updated successfully", 200));
    }

    @Override
    public ResponseEntity<Object> getCoordinates(String deviceId) {
        Optional<PacketBrokerCoordinatesEntity> packetBrokerCoordinatesEntityOptional = packetBrokerRepository.findByDeviceId(deviceId);
        if (packetBrokerCoordinatesEntityOptional.isPresent()) {
            return ResponseEntity.ok(new XconnectCoordinatesResponseDTO(packetBrokerCoordinatesEntityOptional.get()));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Packet broker coordinates data is not found for given device", 400));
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
            PacketBrokerMapEntity packetBrokerMapEntity = configureMapRequestDTO.getIsUpdate() ? packetBrokerMapEntityRepository.findByDeviceIdAndMapId(configureMapRequestDTO.getDeviceId(), configureMapRequestDTO.getMapId()) : new PacketBrokerMapEntity();
            packetBrokerMapEntity.setDeviceId(configureMapRequestDTO.getDeviceId());
            packetBrokerMapEntity.setMapId(configureMapRequestDTO.getMapId());
            packetBrokerMapEntity.setFrom(configureMapRequestDTO.getFrom());
            packetBrokerMapEntity.setTo(configureMapRequestDTO.getTo());
            packetBrokerMapEntity.setPushVlan(configureMapRequestDTO.getPushVlan());
            packetBrokerMapEntity.setDescription(configureMapRequestDTO.getDescription());
            packetBrokerMapEntityRepository.save(packetBrokerMapEntity);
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
            PacketBrokerMapEntity packetBrokerMapEntity = packetBrokerMapEntityRepository.findByDeviceIdAndMapId(configureMapRequestDTO.getDeviceId(), configureMapRequestDTO.getMapId());
            packetBrokerMapEntityRepository.delete(packetBrokerMapEntity);
            return ResponseEntity.ok(new BaseResponseDTO("Map is deleted successfully", 200));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Error occurred: Map is not deleted", 400));
    }

    private static String toJsonString(Map<String, String> map) {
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
        map.put("action", ruleRequestDTO.getAction());
        map.put("ipdst", ruleRequestDTO.getIpdst());
        map.put("ttl", ruleRequestDTO.getTtl());
        map.put("protocol", ruleRequestDTO.getStats());
        map.put("counters", ruleRequestDTO.getSrcmac());
        map.put("stats", ruleRequestDTO.getDestmac());
        map.put("srcmac", ruleRequestDTO.getEthertype());
        map.put("destmac", ruleRequestDTO.getIpsrc());
        map.put("ethertype", ruleRequestDTO.getSrcipv6());
        map.put("ipsrc", ruleRequestDTO.getSmask());
        map.put("srcipv6", ruleRequestDTO.getDstipv6());
        map.put("smask", ruleRequestDTO.getDmask());
        map.put("dstipv6", ruleRequestDTO.getSrc_l4port());
        map.put("dmask", ruleRequestDTO.getDst_l4port());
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
            RuleEntity ruleEntity = ruleRequestDTO.getIsUpdate() ? ruleRepository.findByDeviceIdAndRuleId(ruleRequestDTO.getDeviceId(), ruleRequestDTO.getRuleId()) : new RuleEntity();
            ruleEntity.setDeviceId(ruleRequestDTO.getDeviceId());
            ruleEntity.setMapId(ruleRequestDTO.getMapId());
            ruleEntity.setRuleId(ruleRequestDTO.getRuleId());
            ruleEntity.setAction(ruleRequestDTO.getAction());
            ruleEntity.setIpdst(ruleRequestDTO.getIpdst());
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
        String url = "http://" + ruleRequestDTO.getDeviceId() + ":8090/rules/" + ruleRequestDTO.getRuleId();
        ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.DELETE, null, String.class);
        String status = response.getBody();
        if (!status.contains("errval")) {
            RuleEntity ruleEntity = ruleRepository.findByDeviceIdAndRuleId(ruleRequestDTO.getDeviceId(), ruleRequestDTO.getRuleId());
            ruleRepository.delete(ruleEntity);
            return ResponseEntity.ok(new BaseResponseDTO("Rule is deleted successfully", 200));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Error occurred: Rule is not deleted", 400));
    }
}
