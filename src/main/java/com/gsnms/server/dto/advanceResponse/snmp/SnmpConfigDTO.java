package com.gsnms.server.dto.advanceResponse.snmp;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor

public class SnmpConfigDTO {

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    @JsonProperty(value = "SNMP Open")
    private Object snmp_open;

    @JsonProperty(value = "CPU Threshold")
    private Object cpu_threshold;

    @JsonProperty(value = "Port Threshold")
    private Object port_threshold;

    @JsonProperty(value = "RAM Threshold")
    private Object ram_threshold;

    // Constructor to initialize with default values
    public SnmpConfigDTO(Map<String, Object> stringObjectMap) {
        this.snmp_open = stringObjectMap.getOrDefault("snmp_open", "0");
        this.cpu_threshold = stringObjectMap.getOrDefault("cpu_threshold", "80");
        this.port_threshold = stringObjectMap.getOrDefault("port_threshold", "0");
        this.ram_threshold = stringObjectMap.getOrDefault("ram_threshold", "80");
    }

    // Method to convert DTO to a Map with null handling
    public Map<String, Object> toMap() {
        Map<String, Object> map = new HashMap<>();
        if (this.snmp_open != null) map.put("snmp_open", this.snmp_open);
        if (this.cpu_threshold != null) map.put("cpu_threshold", this.cpu_threshold);
        if (this.port_threshold != null) map.put("port_threshold", this.port_threshold);
        if (this.ram_threshold != null) map.put("ram_threshold", this.ram_threshold);
        return map;
    }
}
