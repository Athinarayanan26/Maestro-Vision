package com.gsnms.server.dto.advanceResponse.actions;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.Map;

public class ActionsConfigBasicListDTO {
    @JsonProperty(value = "Type")
    private String type;

    @JsonProperty(value = "Interfaces")
    private Object interfaces;

    @JsonProperty(value = "Elags")
    private String elags;

    @JsonProperty(value = "Load Balance Mode")
    private String load_balance_mode;

    @JsonProperty(value = "Load Balance Weight")
    private String load_balance_weight;
    public ActionsConfigBasicListDTO(Map<String, Object> dynamicValue) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.type = dynamicValue.containsKey("type") ? advanceCommonUtils.convertToString(dynamicValue.get("type")) : "";
        if (type instanceof String) {
            String mode = (String) type;
            if (isValidType(mode)) {
                this.type = mode;
            } else {
                this.type = ""; // or any other default value
            }
        } else {
            this.type = ""; // Default value if not a string or invalid
        }
        this.interfaces = dynamicValue.getOrDefault("interfaces", "");

        this.elags = dynamicValue.containsKey("elags") ?
                advanceCommonUtils.convertToString(dynamicValue.get("elags")) : "";

        this.load_balance_mode = dynamicValue.containsKey("load_balance_mode") ?
                advanceCommonUtils.convertToString(dynamicValue.get("load_balance_mode")) : "";

        this.load_balance_weight = dynamicValue.containsKey("load_balance_weight") ?
                advanceCommonUtils.convertToString(dynamicValue.get("load_balance_weight")) : "";

    }

    private boolean isValidType(String mode) {
        return "forward".equals(mode) || "load_balance".equals(mode) || "copy".equals(mode) || "drop".equals(mode) ;
    }
}
