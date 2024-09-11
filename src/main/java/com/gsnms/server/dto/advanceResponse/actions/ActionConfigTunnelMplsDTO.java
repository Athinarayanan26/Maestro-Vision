package com.gsnms.server.dto.advanceResponse.actions;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.Map;

public class ActionConfigTunnelMplsDTO {
    @JsonProperty(value = "Switch")
    private Object switchField;

    @JsonProperty(value = "mpls_layers")
    private Object mplsLayers;
    public ActionConfigTunnelMplsDTO(Map<String, Object> obj) {
        this.switchField = obj.getOrDefault("switch", "");
        this.mplsLayers = obj.getOrDefault("mpls_layers", "");
    }
}
