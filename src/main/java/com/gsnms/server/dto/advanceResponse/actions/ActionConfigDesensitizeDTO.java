package com.gsnms.server.dto.advanceResponse.actions;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.Map;

public class ActionConfigDesensitizeDTO {
    @JsonProperty(value = "Switch")
    private Object switchField;

    @JsonProperty(value = "desensitization_select_mode")
    private String desensitizationSelectMode;

    @JsonProperty(value = "desensitization_from")
    private Object desensitizationFrom;

    @JsonProperty(value = "desensitization_to")
    private Object desensitizationTo;

    @JsonProperty(value = "desensitization_times")
    private Object desensitizationTimes;

    @JsonProperty(value = "desensitization_regex")
    private Object desensitizationRegex;

    @JsonProperty(value = "desensitization_mode")
    private String desensitizationMode;

    @JsonProperty(value = "desensitization_set_hex")
    private Object desensitizationSetHex;

    @JsonProperty(value = "desensitization_keyword_offset")
    private Object desensitizationKeywordOffset;

    @JsonProperty(value = "desensitization_keyword_length")
    private Object desensitizationKeywordLength;

    @JsonProperty(value = "desensitization_offset_type")
    private String desensitizationOffsetType;

    @JsonProperty(value = "desensitization_offset")
    private Object desensitizationOffset;

    @JsonProperty(value = "desensitization_length")
    private Object desensitizationLength;

    @JsonProperty(value = "desensitization_rc4_key")
    private String desensitizationRc4Key;

    public ActionConfigDesensitizeDTO(Map<String, Object> obj) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.switchField = obj.getOrDefault("switch", "");
        this.desensitizationSelectMode = obj.containsKey("desensitizationSelectMode") ? advanceCommonUtils.convertToString(obj.get("desensitizationSelectMode")) : "";
        this.desensitizationFrom = obj.getOrDefault("desensitization_from", "");
        this.desensitizationTo = obj.getOrDefault("desensitization_to", "");
        this.desensitizationTimes = obj.getOrDefault("desensitization_times", "");
        this.desensitizationRegex = obj.getOrDefault("desensitization_regex", "");
        this.desensitizationMode = obj.containsKey("desensitizationMode") ? advanceCommonUtils.convertToString(obj.get("desensitizationMode")) : "";
        this.desensitizationSetHex = obj.getOrDefault("desensitization_set_hex", "");
        this.desensitizationKeywordOffset = obj.getOrDefault("desensitization_keyword_offset", "");
        this.desensitizationKeywordLength = obj.getOrDefault("desensitization_keyword_length", "");
        this.desensitizationOffsetType = obj.containsKey("desensitizationOffsetType") ? advanceCommonUtils.convertToString(obj.get("desensitizationOffsetType")) : "";
        this.desensitizationOffset = obj.getOrDefault("desensitization_offset", "");
        this.desensitizationLength = obj.getOrDefault("desensitization_length", "");
        this.desensitizationRc4Key = obj.containsKey("desensitizationRc4Key") ? advanceCommonUtils.convertToString(obj.get("desensitizationRc4Key")) : "";
    }
}
