package com.gsnms.server.service.advancePacketBroker;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.gsnms.server.dto.advanceResponse.NetflowConfigDTO;
import org.springframework.http.ResponseEntity;

public interface AdvanceResponseService {
    ResponseEntity<Object> getNetflowConfig(String deviceId);

    ResponseEntity<Object> getNetflowStat(String deviceId);

    ResponseEntity<Object> getSflowConfig(String deviceId);

    ResponseEntity<Object> getSflowStat(String deviceId);

    ResponseEntity<Object> getSystemInfo(String deviceId);

    ResponseEntity<Object> getSystemStatus(String deviceId);

    ResponseEntity<Object> getInterfaceConfig(String deviceId);

    ResponseEntity<Object> getInterfaceStat(String deviceId);

    ResponseEntity<Object> getInterfaceStatus(String deviceId);
}
