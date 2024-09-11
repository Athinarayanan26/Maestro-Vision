package com.gsnms.server.dto.advanceResponse.ingress;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.Map;

public class IngressIpReassConfigDTO {
    @JsonProperty(value = "Ip Reass Cosourcing Drop")
    private String ip_reass_cosourcing_drop;
    @JsonProperty(value = "Ip Reass Output Enable")
    private String ip_reass_output_enable;
    @JsonProperty(value = "Ip Reass Layers")
    private String ip_reass_layers;

    public IngressIpReassConfigDTO(Map<String, Object> jsonObject) {
        this.ip_reass_cosourcing_drop = getStringFromMap(jsonObject, "ip_reass_cosourcing_drop");
        this.ip_reass_output_enable = getStringFromMap(jsonObject, "ip_reass_output_enable");
        this.ip_reass_layers = getStringFromMap(jsonObject, "ip_reass_layers");

    }
    private String getStringFromMap(Map<String, Object> map, String key) {
        return map.containsKey(key) ? String.valueOf(map.get(key)) : "0";
    }
}
