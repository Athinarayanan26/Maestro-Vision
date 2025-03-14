package com.gsnms.server.dto.advanceResponse.lldp;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.Map;

public class LLdpStatCapabilityDTO {
    @JsonProperty(value = "Bridge")
    private String bridge;
    @JsonProperty(value = "Router")
    private String router;
    @JsonProperty(value = "WLAN")
    private String wlan;
    @JsonProperty(value = "Station")
    private String station;

    public LLdpStatCapabilityDTO(Map<String, Object> obj) {
        this.bridge = obj.getOrDefault("bridge", "").toString();
        this.router = obj.getOrDefault("router", "").toString();
        this.wlan = obj.getOrDefault("wlan", "").toString();
        this.station = obj.getOrDefault("station", "").toString();
    }
}
