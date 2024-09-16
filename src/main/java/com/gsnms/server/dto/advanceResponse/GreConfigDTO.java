package com.gsnms.server.dto.advanceResponse;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.Map;

public class GreConfigDTO {

    @JsonProperty(value = "Gre Ppp Eth Enable")
    private Object gre_ppp_eth_enable;

    public GreConfigDTO(Map<String, Object> stringObjectMap) {
        this.gre_ppp_eth_enable = stringObjectMap.getOrDefault("gre_ppp_eth_enable", "0");

    }
}
