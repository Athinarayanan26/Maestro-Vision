package com.gsnms.server.dto.advanceResponse.actions;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.Map;

public class ActionConfigTunnelVlanDTO {
    @JsonProperty(value = "Switch")
    private Object switchField;

    @JsonProperty(value = "vlan_layes")
    private Object vlanLayes;
    public ActionConfigTunnelVlanDTO(Map<String, Object> obj) {
        this.switchField = obj.getOrDefault("switch", "");
        this.vlanLayes = obj.getOrDefault("vlan_layes", "");
    }
}
