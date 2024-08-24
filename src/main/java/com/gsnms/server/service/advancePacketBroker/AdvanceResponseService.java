package com.gsnms.server.service.advancePacketBroker;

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

    ResponseEntity<Object> getInterfacePhysicalInfo(String deviceId);

    ResponseEntity<Object> getSystemFrestMem(String deviceId);

    ResponseEntity<Object> getSystemMode(String deviceId);

    ResponseEntity<Object> getSystemSlot(String deviceId);

    ResponseEntity<Object> getSystemSfcfg(String deviceId);
}
