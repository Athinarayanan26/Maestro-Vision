package com.gsnms.server.service.advancePacketBroker;


import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.gsnms.server.dto.advanceResponse.*;
import com.gsnms.server.entity.advance.NetflowEntity;
import com.gsnms.server.entity.advance.SflowEntity;
import com.gsnms.server.entity.advance.SystemEntity;
import com.gsnms.server.repository.advance.NetflowRepository;
import com.gsnms.server.repository.advance.SflowRepository;
import com.gsnms.server.repository.advance.SystemRepository;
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

    @Autowired
    SystemRepository systemRepository;


    @Override
    public ResponseEntity<NetflowConfigDTO> getNetflowConfig(String deviceId) {
        try {
            NetflowEntity netflowEntity = netflowRepository.findByDeviceId(deviceId).get();
            Map<String, Object> netflowMap = (Map<String, Object>) netflowEntity.getNetflowConfig();
            //Object netflowObj = netflowEntity.getNetflowConfig();
            //ObjectMapper objectMapper = new ObjectMapper();
            // NetflowConfigDTO netflowConfigDTO = objectMapper.convertValue(netflowObj, NetflowConfigDTO.class);
            NetflowConfigDTO netflowConfigDTO = new NetflowConfigDTO(netflowMap);
            return ResponseEntity.ok(netflowConfigDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting netflowConfig to JSON", e);
//            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());

        }
        return null;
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
//            Map<String, Object> sflowMap = (Map<String, Object>) sflowEntity.getSflowConfig();
//            SflowConfigDTO sflowConfigDTO = new SflowConfigDTO(sflowMap);
            Object sflowObj = sflowEntity.getSflowConfig();
            ObjectMapper objectMapper = new ObjectMapper();
//            JSONObject sflowObj = (JSONObject) sflowEntity.getSflowConfig();
//            String sflowString = String.valueOf(sflowObj);
//            SflowConfigDTO sflowConfigDTO = objectMapper.convertValue(sflowString, SflowConfigDTO.class);
            SflowConfigDTO sflowConfigDTO = objectMapper.convertValue(sflowObj, SflowConfigDTO.class);

            SflowConfigNamesDTO sflowDTO = new SflowConfigNamesDTO(sflowConfigDTO);
            System.out.println("==================SflowConfigNamesDTO========= " + sflowDTO);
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

    @Override
    public ResponseEntity<Object> getSystemInfo(String deviceId) {
        try {

            SystemEntity systemEntity = systemRepository.findByDeviceId(deviceId).get();
            Map<String, Object> systemMap = (Map<String, Object>) systemEntity.getInfo();
            SystemInfoDTO systemInfoDTO = new SystemInfoDTO(systemMap);
            return ResponseEntity.ok(systemInfoDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting netflowConfig to JSON", e);
//            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());

        }
        return null;
    }

    @Override
    public ResponseEntity<Object> getSystemStatus(String deviceId) {
        try {

            SystemEntity systemEntity = systemRepository.findByDeviceId(deviceId).get();
            Map<String, Object> systemMap = (Map<String, Object>) systemEntity.getSystemstatus();
            SystemStatusDTO systemInfoDTO = new SystemStatusDTO(systemMap);
            return ResponseEntity.ok(systemInfoDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting netflowConfig to JSON", e);
//            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());

        }
        return null;
    }

}
