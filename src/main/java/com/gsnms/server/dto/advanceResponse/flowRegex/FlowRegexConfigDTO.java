package com.gsnms.server.dto.advanceResponse.flowRegex;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class FlowRegexConfigDTO {
    @JsonProperty(value = "Flow Timeout")
    private Object flow_timeout;

    @JsonProperty(value = "Cache Max Num")
    private Object cache_max_num;

    // Constructor to set default values
    public FlowRegexConfigDTO(Map<String, Object> stringObjectMap) {
        this.flow_timeout = stringObjectMap.getOrDefault("flow_timeout", "5");
        this.cache_max_num = stringObjectMap.getOrDefault("cache_max_num", "0");
    }
}
