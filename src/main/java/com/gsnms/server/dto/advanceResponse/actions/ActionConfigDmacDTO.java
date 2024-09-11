package com.gsnms.server.dto.advanceResponse.actions;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.Map;

public class ActionConfigDmacDTO {
    @JsonProperty(value = "Switch")
    private Object switchField;

    @JsonProperty(value = "hash_modulus")
    private Object hashModulus;

    @JsonProperty(value = "ip_len")
    private Object ipLen;

    @JsonProperty(value = "fill_zero_enable")
    private Object fillZeroEnable;
    public ActionConfigDmacDTO(Map<String, Object> obj) {
        this.switchField = obj.getOrDefault("switch", "");
        this.hashModulus = obj.getOrDefault("hash_modulus", "");
        this.ipLen = obj.getOrDefault("ip_len", "");
        this.fillZeroEnable = obj.getOrDefault("fill_zero_enable", "");
    }
}
