package com.gsnms.server.dto.advanceResponse.interfaces;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor

public class InterfaceTcpReassConfigDTO {
    @JsonProperty(value = "Inner Enable")
    private String inner_enable;
    @JsonProperty(value = "Outer Enable")
    private String outer_enable;

    public InterfaceTcpReassConfigDTO(Map<String, Object> dynamicValue) {

        this.inner_enable = getStringFromMap(dynamicValue, "inner_enable");
        this.outer_enable = getStringFromMap(dynamicValue, "outer_enable");

    }
    private String getStringFromMap(Map<String, Object> map, String key) {
        Object value = map.get(key);
        return value != null ? value.toString() : "";
    }

    public Object toPutMap() {

        Map<String, Object> map = new HashMap<>();
        if (this.inner_enable != null) {
            map.put("inner_enable", this.inner_enable);
        }

        if (this.outer_enable != null) {
            map.put("outer_enable", this.outer_enable);
        }
        return map;
    }
}
