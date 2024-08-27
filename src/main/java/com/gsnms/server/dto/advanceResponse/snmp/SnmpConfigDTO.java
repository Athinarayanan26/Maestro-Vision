package com.gsnms.server.dto.advanceResponse.snmp;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.Map;

public class SnmpConfigDTO {

    @JsonProperty(value = "SNMP Open")
    private Object snmp_open;

    @JsonProperty(value = "CPU Threshold")
    private Object cpu_threshold;

    @JsonProperty(value = "Port Threshold")
    private Object port_threshold;

    @JsonProperty(value = "RAM Threshold")
    private Object ram_threshold;

    public SnmpConfigDTO(Map<String, Object> stringObjectMap) {
        this.snmp_open = stringObjectMap.getOrDefault("snmp_open", "0");
        this.cpu_threshold = stringObjectMap.getOrDefault("cpu_threshold", "80");
        this.port_threshold = stringObjectMap.getOrDefault("port_threshold", "0");
        this.ram_threshold = stringObjectMap.getOrDefault("ram_threshold", "80");
    }
}
