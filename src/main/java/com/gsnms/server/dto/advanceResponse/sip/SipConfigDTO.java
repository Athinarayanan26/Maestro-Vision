package com.gsnms.server.dto.advanceResponse.sip;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.Map;

public class SipConfigDTO {
    @JsonProperty(value = "Sip Decode Switch")
    private Object sip_decode_switch;

    @JsonProperty(value = "Sip Unidirectional Assoc Switch")
    private Object sip_unidirectional_assoc_switch;

    public SipConfigDTO(Map<String, Object> stringObjectMap) {
        this.sip_decode_switch = stringObjectMap.getOrDefault("sip_decode_switch", "1");
        this.sip_unidirectional_assoc_switch = stringObjectMap.getOrDefault("sip_unidirectional_assoc_switch", "1");
    }

}
