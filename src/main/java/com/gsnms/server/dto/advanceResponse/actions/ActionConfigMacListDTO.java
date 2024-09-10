package com.gsnms.server.dto.advanceResponse.actions;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.Map;

public class ActionConfigMacListDTO {

    @JsonProperty(value = "Switch")
    private Object switchField; // Renamed 'switch' to 'switchField' to avoid conflict with Java keyword

    @JsonProperty(value = "Sample Output Mode")
    private String sample_output_mode;

    @JsonProperty(value = "Sample Output Layer Type")
    private String sample_output_layer_type;

    @JsonProperty(value = "Sample Output Interval Start")
    private Object sample_output_interval_start;

    @JsonProperty(value = "Sample Output Interval End")
    private Object sample_output_interval_end;

    @JsonProperty(value = "Sample Output Interval Base")
    private Object sample_output_interval_base;

    public ActionConfigMacListDTO(Map<String, Object> obj) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.switchField = obj.getOrDefault("switch", "");  // using 'switchField' instead of 'switch'
        this.sample_output_mode = obj.containsKey("sample_output_mode") ? advanceCommonUtils.convertToString(obj.get("sample_output_mode")) : "";

        this.sample_output_layer_type = obj.containsKey("sample_output_layer_type") ? advanceCommonUtils.convertToString(obj.get("sample_output_layer_type")) : "";

        this.sample_output_interval_start = obj.getOrDefault("sample_output_interval_start", "");
        this.sample_output_interval_end = obj.getOrDefault("sample_output_interval_end", "");
        this.sample_output_interval_base = obj.getOrDefault("sample_output_interval_base", "");

    }
}
