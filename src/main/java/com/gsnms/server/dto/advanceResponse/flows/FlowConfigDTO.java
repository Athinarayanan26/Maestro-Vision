package com.gsnms.server.dto.advanceResponse.flows;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;
@Data
@AllArgsConstructor
@NoArgsConstructor
public class FlowConfigDTO {
    @JsonProperty(value = "Only Outer Stat Enable")
    private Object only_outer_stat_enable;

    @JsonProperty(value = "Tcp Flow Enable")
    private Object tcp_flow_enable;

    // Constructor to set default values
    public FlowConfigDTO(Map<String, Object> stringObjectMap) {
        // Initialize existing fields ...

        this.only_outer_stat_enable = stringObjectMap.getOrDefault("only_outer_stat_enable", "");
        this.tcp_flow_enable = stringObjectMap.getOrDefault("tcp_flow_enable", "");
    }
}
