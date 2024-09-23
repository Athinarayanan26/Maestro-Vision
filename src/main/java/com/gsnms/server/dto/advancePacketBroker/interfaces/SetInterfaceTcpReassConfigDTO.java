package com.gsnms.server.dto.advancePacketBroker.interfaces;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor

public class SetInterfaceTcpReassConfigDTO {
    @JsonProperty(value = "Inner Enable")
    private Integer inner_enable;
    @JsonProperty(value = "Outer Enable")
    private Integer outer_enable;

    public SetInterfaceTcpReassConfigDTO(Map<String, Object> dynamicValue) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
            this.inner_enable = dynamicValue.containsKey("inner_enable")
                    ? advanceCommonUtils.convertToInt(dynamicValue.get("inner_enable"))
                    : null;
            this.outer_enable = dynamicValue.containsKey("outer_enable")
                    ? advanceCommonUtils.convertToInt(dynamicValue.get("outer_enable"))
                    : null;

    }
    private String getStringFromMap(Map<String, Object> map, String key) {
        Object value = map.get(key);
        return value != null ? value.toString() : "";
    }
}
