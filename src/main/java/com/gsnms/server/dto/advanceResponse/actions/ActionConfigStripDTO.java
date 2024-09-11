package com.gsnms.server.dto.advanceResponse.actions;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.Map;

public class ActionConfigStripDTO {
    @JsonProperty(value = "Switch")
    private Object switchField;

    @JsonProperty(value = "strip_type_of_offset")
    private String stripTypeOfOffset;

    @JsonProperty(value = "strip_offset")
    private String stripOffset;

    @JsonProperty(value = "strip_length")
    private String stripLength;

    public ActionConfigStripDTO(Map<String, Object> obj) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.switchField = obj.getOrDefault("switch", "");
        this.stripTypeOfOffset = obj.containsKey("stripTypeOfOffset") ? advanceCommonUtils.convertToString(obj.get("stripTypeOfOffset")) : "";
        this.stripOffset = obj.containsKey("stripOffset") ? advanceCommonUtils.convertToString(obj.get("stripOffset")) : "";
        this.stripLength = obj.containsKey("stripLength") ? advanceCommonUtils.convertToString(obj.get("stripLength")) : "";
    }
}
