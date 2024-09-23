package com.gsnms.server.dto.advancePacketBroker.interfaces;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor

public class SetInterfaceIpReassConfigDTO {
    @JsonProperty(value = "Ip Reass Cosourcing Drop")
    private Object ip_reass_cosourcing_drop;
    @JsonProperty(value = "Ip Reass Output Enable")
    private Object ip_reass_output_enable;
    @JsonProperty(value = "Ip Reass Layers")
    private Object ip_reass_layers;

    public SetInterfaceIpReassConfigDTO(Map<String, Object> jsonObject) {
        this.ip_reass_cosourcing_drop = getStringFromMap(jsonObject, "ip_reass_cosourcing_drop");
        this.ip_reass_output_enable = getStringFromMap(jsonObject, "ip_reass_output_enable");
        this.ip_reass_layers = getStringFromMap(jsonObject, "ip_reass_layers");

    }
    private String getStringFromMap(Map<String, Object> map, String key) {
        return map.containsKey(key) ? String.valueOf(map.get(key)) : "0";
    }
}
