package com.gsnms.server.dto.advanceResponse.actions;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.Map;

public class ActionConfigTunnelVxlanDTO {
    @JsonProperty(value = "Switch")
    private Object switchField;

    @JsonProperty(value = "vxlan_layers")
    private Object vxlanLayers;
    public ActionConfigTunnelVxlanDTO(Map<String, Object> obj) {
        this.switchField = obj.getOrDefault("switch", "");
        this.vxlanLayers = obj.getOrDefault("vxlan_layers", "");
    }
}
