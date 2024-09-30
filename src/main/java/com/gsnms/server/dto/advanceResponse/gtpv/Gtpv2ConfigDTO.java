package com.gsnms.server.dto.advanceResponse.gtpv;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class Gtpv2ConfigDTO {
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    @JsonProperty(value = "GTPV2 Enable")
    private Object gtpv2_enable;

    // Constructor with Map input for initializing default values
    public Gtpv2ConfigDTO(Map<String, Object> stringObjectMap) {
        this.gtpv2_enable = stringObjectMap.getOrDefault("gtpv2_enable", "1");
    }

    // Method to convert DTO to a Map with null handling
    public Map<String, Object> toMap() {
        Map<String, Object> map = new HashMap<>();
        map.put("gtpv2_enable", this.gtpv2_enable != null ? this.gtpv2_enable : "1");
        return map;
    }
}


