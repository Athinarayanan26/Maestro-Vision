package com.gsnms.server.dto.advanceResponse.sftm;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.Map;

public class SftmCommonDTO {
    @JsonProperty(value = "Phy Port Cnt")
    private Object phy_port_cnt;

    @JsonProperty(value = "Tm Grp Cnt")
    private Object tm_grp_cnt;

    @JsonProperty(value = "Feature On")
    private Object feature_on;

    public SftmCommonDTO(Map<String, Object> stringObjectMap) {
        this.phy_port_cnt = stringObjectMap.getOrDefault("phy_port_cnt", "1");
        this.tm_grp_cnt = stringObjectMap.getOrDefault("tm_grp_cnt", "");
        this.feature_on = stringObjectMap.getOrDefault("feature_on", "");


    }
}
