package com.gsnms.server.dto.advanceResponse.actions;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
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
        return "forward".equals(mode) || "load_balance".equals(mode) || "copy".equals(mode) || "drop".equals(mode);
    }

    public Map<String, Object> toMap(Map<String, Object> dynamicAttributesvalue) {
        System.out.println("dynamicAttributesvalue encap: " + dynamicAttributesvalue);
        Map<String, Object> resultMap = new HashMap<>();

        for (Map.Entry<String, Object> entry : dynamicAttributesvalue.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            System.out.println("key & value" + key + "," + value);
            //    System.out.println("valueeeeeeedynamicAttributes"+dynamicAttributes);
            resultMap = new HashMap<>();
            if (key.equals("Type")) {
                System.out.println("type");
                resultMap.put("type", value);
            }

            else if (key.equals("Interfaces")) {
                System.out.println("interfaces");
                resultMap.put("interfaces", value);
            }

            else if (key.equals("Elags")) {
                System.out.println("elags");
                resultMap.put("elags", value);
            }

            else if (key.equals("Load Balance Mode")) {
                System.out.println("load_balance_mode");
                resultMap.put("load_balance_mode", value);
            }
            else if (key.equals("Load Balance Weight")) {
                System.out.println("load_balance_weight");
                resultMap.put("load_balance_weight", value);
            }

        }
        return resultMap;
    }
    public Map<String, Object> toPutMap() {
        Map<String, Object> map = new HashMap<>();
        if (this.type != null) map.put("type", this.type);
        if (this.interfaces != null) map.put("interfaces", this.interfaces);
        if (this.elags != null) map.put("elags", this.elags);
        if (this.load_balance_mode != null) map.put("load_balance_mode", this.load_balance_mode);
        if (this.load_balance_weight != null) map.put("load_balance_weight", this.load_balance_weight);
        return map;
    }
}


