package com.gsnms.server.service.advancePacketBroker;

import com.fasterxml.jackson.core.JsonProcessingException;
import org.springframework.http.ResponseEntity;

public interface AdvanceResponseService {
    ResponseEntity<Object> getNetflowConfig(String deviceId);

    ResponseEntity<Object> getNetflowStat(String deviceId);

    ResponseEntity<Object> getSflowConfig(String deviceId);

    ResponseEntity<Object> getSflowStat(String deviceId);
}
