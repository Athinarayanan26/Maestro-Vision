package com.gsnms.server.dto.advanceResponse;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class GreConfigDTO {

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    @JsonProperty(value = "Gre Ppp Eth Enable")
    private Object gre_ppp_eth_enable;

    // Constructor to initialize from Map
    public GreConfigDTO(Map<String, Object> stringObjectMap) {
        this.gre_ppp_eth_enable = stringObjectMap.getOrDefault("gre_ppp_eth_enable", "0");
    }

    // Method to convert DTO to a Map with null handling
    public Map<String, Object> toMap() {
        Map<String, Object> map = new HashMap<>();
        map.put("gre_ppp_eth_enable", this.gre_ppp_eth_enable != null ? this.gre_ppp_eth_enable : "0");
        return map;
    }
}
