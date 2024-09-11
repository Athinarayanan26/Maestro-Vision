package com.gsnms.server.dto.advanceResponse.ingress;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor

public class IngressTcpReassConfigDTO {
    @JsonProperty(value = "Inner Enable")
    private String inner_enable;
    @JsonProperty(value = "Outer Enable")
    private String outer_enable;

    public IngressTcpReassConfigDTO(Map<String, Object> dynamicValue) {
        this.inner_enable = getStringFromMap(dynamicValue, "inner_enable");
        this.outer_enable = getStringFromMap(dynamicValue, "outer_enable");

    }
    private String getStringFromMap(Map<String, Object> map, String key) {
        Object value = map.get(key);
        return value != null ? value.toString() : "";
    }


}
