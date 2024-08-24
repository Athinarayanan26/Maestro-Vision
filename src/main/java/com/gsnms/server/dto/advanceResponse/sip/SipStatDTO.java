package com.gsnms.server.dto.advanceResponse.sip;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.Map;

public class SipStatDTO {
    @JsonProperty(value = "Request Count")
    private Object request_count;

    @JsonProperty(value = "Response Count")
    private Object response_count;

    public SipStatDTO(Map<String, Object> stringObjectMap) {
        this.request_count = stringObjectMap.getOrDefault("request_count", "");
        this.response_count = stringObjectMap.getOrDefault("response_count", "");
    }
}
