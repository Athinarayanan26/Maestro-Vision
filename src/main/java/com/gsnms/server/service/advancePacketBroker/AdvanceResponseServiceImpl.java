package com.gsnms.server.service.advancePacketBroker;


import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.gsnms.server.dto.advanceResponse.*;
import com.gsnms.server.entity.advance.NetflowEntity;
import com.gsnms.server.entity.advance.SflowEntity;
import com.gsnms.server.repository.advance.NetflowRepository;
import com.gsnms.server.repository.advance.SflowRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
public class AdvanceResponseServiceImpl implements AdvanceResponseService {
    public static final Logger LOGGER = LoggerFactory.getLogger(AdvanceResponseServiceImpl.class);

    @Autowired
    NetflowRepository netflowRepository;

    @Autowired
    SflowRepository sflowRepository;

    @Override
    public ResponseEntity<Object> getNetflowConfig(String deviceId) {
        try {
            NetflowEntity netflowEntity = netflowRepository.findByDeviceId(deviceId).get();
            Object netflowObj = netflowEntity.getNetflowConfig();
            ObjectMapper objectMapper = new ObjectMapper();
            NetflowConfigDTO netflowConfigDTO = objectMapper.convertValue(netflowObj, NetflowConfigDTO.class);
            return ResponseEntity.ok(netflowConfigDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting netflowConfig to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }

    }

    @Override
    public ResponseEntity<Object> getNetflowStat(String deviceId) {
        try {
            NetflowEntity netflowEntity = netflowRepository.findByDeviceId(deviceId).get();
            Object netflowObj = netflowEntity.getNetflowStat();
            ObjectMapper objectMapper = new ObjectMapper();
            NetflowStatDTO netflowStatDTO = objectMapper.convertValue(netflowObj, NetflowStatDTO.class);
            return ResponseEntity.ok(netflowStatDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting netflowStat to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage()); // Return error response
        }
    }

    @Override
    public ResponseEntity<Object> getSflowConfig(String deviceId) {
        try {
            SflowEntity sflowEntity = sflowRepository.findByDeviceId(deviceId).get();
            Object sflowObj = sflowEntity.getSflowConfig();
            ObjectMapper objectMapper = new ObjectMapper();
         SflowConfigDTO sflowConfigDTO = objectMapper.convertValue(sflowObj, SflowConfigDTO.class);
            return ResponseEntity.ok(sflowConfigDTO);
           } catch (Exception e) {
            LOGGER.error("Error converting sflowConfig to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getSflowStat(String deviceId) {
        try {
            SflowEntity sflowEntity = sflowRepository.findByDeviceId(deviceId).orElseThrow(() -> new RuntimeException("SflowEntity not found"));
            Object sflowObj = sflowEntity.getSflowStat();
            ObjectMapper objectMapper = new ObjectMapper();
            Map<String, SflowStatListDTO> sflowStatMap = objectMapper.convertValue(sflowObj, new TypeReference<Map<String, SflowStatListDTO>>() {
            });
            SflowStatDTO sflowStatDTO = new SflowStatDTO(sflowStatMap);
            return ResponseEntity.ok(sflowStatDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting sflowStat to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

}
