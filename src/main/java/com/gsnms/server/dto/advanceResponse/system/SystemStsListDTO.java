package com.gsnms.server.dto.advanceResponse.system;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.Map;

public class SystemStsListDTO {
    @JsonProperty(value = "error")
    private Object error;

    @JsonProperty(value = "op")
    private Object op;

    @JsonProperty(value = "time")
    private Object time;

    public SystemStsListDTO(Map<String, Object> dynamicValue) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.error = dynamicValue.containsKey("error") ?advanceCommonUtils.convertToString(dynamicValue.get("error")) : "false";
        this.op = dynamicValue.containsKey("op") ?advanceCommonUtils.convertToString(dynamicValue.get("op")) : "None";
        this.time = dynamicValue.containsKey("time") ?advanceCommonUtils.convertToString(dynamicValue.get("time")) : "None";

    }
}

