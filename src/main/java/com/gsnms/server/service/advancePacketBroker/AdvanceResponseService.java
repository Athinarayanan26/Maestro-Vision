package com.gsnms.server.service.advancePacketBroker;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.gsnms.server.dto.advanceResponse.NetflowConfigDTO;
import org.springframework.http.ResponseEntity;

public interface AdvanceResponseService {
    ResponseEntity<NetflowConfigDTO> getNetflowConfig(String deviceId);

    ResponseEntity<Object> getNetflowStat(String deviceId);

    ResponseEntity<Object> getSflowConfig(String deviceId);

    ResponseEntity<Object> getSflowStat(String deviceId);

    ResponseEntity<Object> getSystemInfo(String deviceId);

    ResponseEntity<Object> getSystemStatus(String deviceId);
}
