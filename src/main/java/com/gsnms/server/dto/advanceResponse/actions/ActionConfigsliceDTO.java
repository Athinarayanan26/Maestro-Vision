package com.gsnms.server.dto.advanceResponse.actions;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.Map;

public class ActionConfigsliceDTO {
    @JsonProperty(value = "Switch")
    private Object switchField;

    @JsonProperty(value = "slice_bytes")
    private Object sliceBytes;

    @JsonProperty(value = "slice_type")
    private String sliceType;

    @JsonProperty(value = "slice_flag_update")
    private Object sliceFlagUpdate;
    public ActionConfigsliceDTO(Map<String, Object> obj) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.switchField = obj.getOrDefault("switch", "");
        this.sliceBytes = obj.getOrDefault("slice_bytes", "");
        this.sliceType = obj.containsKey("sliceType") ? advanceCommonUtils.convertToString(obj.get("sliceType")) : "";
        this.sliceFlagUpdate = obj.getOrDefault("slice_flag_update", "");
    }
}
