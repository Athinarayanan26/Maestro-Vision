package com.gsnms.server.dto.advanceResponse.flowRegex;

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
public class FlowRegexConfigDTO {
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    @JsonProperty(value = "Flow Timeout")
    private Object flow_timeout;

    @JsonProperty(value = "Cache Max Num")
    private Object cache_max_num;

    // Constructor to set default values
    public FlowRegexConfigDTO(Map<String, Object> stringObjectMap) {
        this.flow_timeout = stringObjectMap.getOrDefault("flow_timeout", "5");
        this.cache_max_num = stringObjectMap.getOrDefault("cache_max_num", "0");
    }

    public Map<String, Object> toMap() {

        Map<String, Object> map = new HashMap<>();
        System.out.println("Converting DTO to Map:");

        if (this.flow_timeout != null) {
            map.put("flow_timeout", this.flow_timeout);
        }

        System.out.println("flow_timeout: " + this.flow_timeout);

        System.out.println("Converting DTO to Map:");

        if (this.cache_max_num != null) {
            map.put("cache_max_num", this.cache_max_num);
        }

        System.out.println("cache_max_num: " + this.cache_max_num);

        System.out.println("mapping"+map);
        return map;
    }

}
