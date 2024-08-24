package com.gsnms.server.service.advancePacketBroker;


import com.gsnms.server.dto.advanceResponse.flows.NetflowConfigDTO;
import com.gsnms.server.dto.advanceResponse.flows.NetflowStatDTO;
import com.gsnms.server.dto.advanceResponse.flows.SflowConfigDTO;
import com.gsnms.server.dto.advanceResponse.flows.SflowStatDTO;
import com.gsnms.server.dto.advanceResponse.interfaces.InterfaceConfigDTO;
import com.gsnms.server.dto.advanceResponse.interfaces.InterfacePhyInfoDTO;
import com.gsnms.server.dto.advanceResponse.interfaces.InterfaceStatDTO;
import com.gsnms.server.dto.advanceResponse.interfaces.InterfaceStatusDTO;
import com.gsnms.server.dto.advanceResponse.system.*;
import com.gsnms.server.entity.advance.InterfaceEntity;
import com.gsnms.server.entity.advance.NetflowEntity;
import com.gsnms.server.entity.advance.SflowEntity;
import com.gsnms.server.entity.advance.SystemEntity;
import com.gsnms.server.repository.advance.InterfaceRepository;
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

    @Autowired
    InterfaceRepository interfaceRepository;


    @Override
    public ResponseEntity<Object> getNetflowConfig(String deviceId) {
        try {
            NetflowEntity netflowEntity = netflowRepository.findByDeviceId(deviceId).get();
            Map<String, Object> netflowMap = (Map<String, Object>) netflowEntity.getConfig();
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
            Map<String, Object> netflowMap = (Map<String, Object>) netflowEntity.getStat();
            //Object netflowObj = netflowEntity.getNetflowConfig();
            //ObjectMapper objectMapper = new ObjectMapper();
            // NetflowConfigDTO netflowConfigDTO = objectMapper.convertValue(netflowObj, NetflowConfigDTO.class);
            NetflowStatDTO netflowDTO = new NetflowStatDTO(netflowMap);
            return ResponseEntity.ok(netflowDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting netflowStat to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage()); // Return error response
        }
    }

    @Override
    public ResponseEntity<Object> getSflowConfig(String deviceId) {
        try {
            SflowEntity sflowEntity = sflowRepository.findByDeviceId(deviceId).get();
            Map<String, Object> sflowMap = (Map<String, Object>) sflowEntity.getConfig();
//            System.out.println("==================sflowMAP========= " + sflowMap);
            SflowConfigDTO sflowConfigDTO = new SflowConfigDTO(sflowMap);
            return ResponseEntity.ok(sflowConfigDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting sflowConfig to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getSflowStat(String deviceId) {
        try {
            SflowEntity sflowEntity = sflowRepository.findByDeviceId(deviceId).get();
            Map<String, Object> sflowMap = (Map<String, Object>) sflowEntity.getStat();
//            System.out.println("==================sflowMAP========= " + sflowMap);
            SflowStatDTO sflowConfigDTO = new SflowStatDTO(sflowMap);
            return ResponseEntity.ok(sflowConfigDTO);
//            System.out.println("==================sflowMAP========= " + sflowMap);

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

    @Override
    public ResponseEntity<Object> getInterfaceConfig(String deviceId) {
        try {
            InterfaceEntity interfaceEntity = interfaceRepository.findByDeviceId(deviceId).get();
            Map<String, Object> dynamicMap = (Map<String, Object>) interfaceEntity.getConfig();
//            System.out.println("==================sflowMAP========= " + sflowMap);
            InterfaceConfigDTO interfaceConfigDTO = new InterfaceConfigDTO(dynamicMap);
            return ResponseEntity.ok(interfaceConfigDTO);
//            System.out.println("==================sflowMAP========= " + sflowMap);

        } catch (Exception e) {
            LOGGER.error("Error converting sflowStat to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getInterfaceStat(String deviceId) {
        try {
            InterfaceEntity interfaceEntity = interfaceRepository.findByDeviceId(deviceId).get();
            Map<String, Object> dynamicMap = (Map<String, Object>) interfaceEntity.getStat();
//            System.out.println("==================sflowMAP========= " + sflowMap);
            InterfaceStatDTO interfaceDTO = new InterfaceStatDTO(dynamicMap);
            return ResponseEntity.ok(interfaceDTO);
//            System.out.println("==================sflowMAP========= " + sflowMap);

        } catch (Exception e) {
            LOGGER.error("Error converting sflowStat to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getInterfaceStatus(String deviceId) {
        try {
            InterfaceEntity interfaceEntity = interfaceRepository.findByDeviceId(deviceId).get();
            Map<String, Object> dynamicMap = (Map<String, Object>) interfaceEntity.getInterfacestatus();
//            System.out.println("==================sflowMAP========= " + sflowMap);
            InterfaceStatusDTO interfaceDTO = new InterfaceStatusDTO(dynamicMap);
            return ResponseEntity.ok(interfaceDTO);
//            System.out.println("==================sflowMAP========= " + sflowMap);

        } catch (Exception e) {
            LOGGER.error("Error converting sflowStat to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getInterfacePhysicalInfo(String deviceId) {
        try {
            InterfaceEntity interfaceEntity = interfaceRepository.findByDeviceId(deviceId).get();
            Map<String, Object> dynamicMap = (Map<String, Object>) interfaceEntity.getPhyinfo();
//            System.out.println("==================sflowMAP========= " + sflowMap);
            InterfacePhyInfoDTO interfaceDTO = new InterfacePhyInfoDTO(dynamicMap);
            return ResponseEntity.ok(interfaceDTO);
//            System.out.println("==================sflowMAP========= " + sflowMap);

        } catch (Exception e) {
            LOGGER.error("Error converting sflowStat to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getSystemFrestMem(String deviceId) {
        try {
            SystemEntity system = systemRepository.findByDeviceId(deviceId).get();
            Map<String, Object> stringObjectMap = (Map<String, Object>) system.getSfrestmem();
            SystemSfrestMemDTO systemDTO = new SystemSfrestMemDTO(stringObjectMap);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting sflowStat to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getSystemMode(String deviceId) {
        try {
            SystemEntity system = systemRepository.findByDeviceId(deviceId).get();
            Map<String, Object> stringObjectMap = (Map<String, Object>) system.getSysmode();
            SystemModeDTO systemDTO = new SystemModeDTO(stringObjectMap);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting sflowStat to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getSystemSlot(String deviceId) {
        try {
            SystemEntity system = systemRepository.findByDeviceId(deviceId).get();
            Map<String, Object> stringObjectMap = (Map<String, Object>) system.getSlot();
            SystemSlotDTO systemDTO = new SystemSlotDTO(stringObjectMap);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting sflowStat to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

    @Override
    public ResponseEntity<Object> getSystemSfcfg(String deviceId) {
        try {
            SystemEntity system = systemRepository.findByDeviceId(deviceId).get();
            Map<String, Object> stringObjectMap = (Map<String, Object>) system.getSfcfg();
            SystemSfcfgDTO systemDTO = new SystemSfcfgDTO(stringObjectMap);
            return ResponseEntity.ok(systemDTO);
        } catch (Exception e) {
            LOGGER.error("Error converting sflowStat to JSON", e);
            return ResponseEntity.status(500).body("Error processing request: " + e.getMessage());
        }
    }

}
