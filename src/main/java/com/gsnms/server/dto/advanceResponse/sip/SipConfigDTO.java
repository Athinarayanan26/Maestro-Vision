package com.gsnms.server.dto.advanceResponse.sip;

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
public class SipConfigDTO {
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    @JsonProperty(value = "Sip Decode Switch")
    private Object sip_decode_switch;

    @JsonProperty(value = "Sip Unidirectional Assoc Switch")
    private Object sip_unidirectional_assoc_switch;

    // Constructor to initialize from Map
    public SipConfigDTO(Map<String, Object> stringObjectMap) {
        this.sip_decode_switch = stringObjectMap.getOrDefault("sip_decode_switch", "1");
        this.sip_unidirectional_assoc_switch = stringObjectMap.getOrDefault("sip_unidirectional_assoc_switch", "1");
    }

    // Method to convert DTO to a Map with null handling
    public Map<String, Object> toMap() {
        Map<String, Object> map = new HashMap<>();
        map.put("sip_decode_switch", this.sip_decode_switch != null ? this.sip_decode_switch : "1");
        map.put("sip_unidirectional_assoc_switch", this.sip_unidirectional_assoc_switch != null ? this.sip_unidirectional_assoc_switch : "1");
        return map;
    }
}


