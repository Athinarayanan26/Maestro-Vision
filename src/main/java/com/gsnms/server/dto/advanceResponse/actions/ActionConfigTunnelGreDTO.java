package com.gsnms.server.dto.advanceResponse.actions;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.Map;

public class ActionConfigTunnelGreDTO {
    @JsonProperty(value = "Switch")
    private Object switchField;

    @JsonProperty(value = "remove_tunnel_header_gre_update_crc")
    private Object removeTunnelHeaderGreUpdateCrc;
    public ActionConfigTunnelGreDTO(Map<String, Object> obj) {
        this.switchField = obj.getOrDefault("switch", "");
        this.removeTunnelHeaderGreUpdateCrc = obj.getOrDefault("remove_tunnel_header_gre_update_crc", "");
    }
}
