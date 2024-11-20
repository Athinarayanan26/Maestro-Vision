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
public class ActionConfigsliceDTO {
    @JsonProperty(value = "Switch")
    private Object switchField;

    @JsonProperty(value = "sliceBytes")
    private Object slice_bytes;

    @JsonProperty(value = "sliceType")
    private String slice_type;

    @JsonProperty(value = "sliceFlagUpdate")
    private Object slice_flag_update;
    public ActionConfigsliceDTO(Map<String, Object> obj) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.switchField = obj.getOrDefault("switch", "");
        this.slice_bytes = obj.getOrDefault("sliceBytes", "");
        this.slice_type = obj.containsKey("sliceType") ? advanceCommonUtils.convertToString(obj.get("sliceType")) : "";
        this.slice_flag_update = obj.getOrDefault("sliceFlagUpdate", "");
    }

    public Map<String, Object> toMap(Map<String, Object> dynamicAttributesvalue) {
        System.out.println("dynamicAttributesvalue encap: " + dynamicAttributesvalue);
        Map<String, Object> resultMap = new HashMap<>();

        for (Map.Entry<String, Object> entry : dynamicAttributesvalue.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            System.out.println("key & value" + key + "," + value);

            // Split the key if necessary and map the corresponding value
            if (key.equals("Switch")) {
                System.out.println("switchfield");
                resultMap.put("switch", value);
            } else if (key.equals("SliceBytes")) {
                System.out.println("slice_bytes");
                resultMap.put("slice_bytes", value);
            } else if (key.equals("sliceType")) {
                System.out.println("sliceType");
                resultMap.put("slice_type", value);
            } else if (key.equals("SliceFlagUpdate")) {
                System.out.println("slice_flag_update");
                resultMap.put("slice_flag_update", value);
            }

        }
        System.out.println("Result Map: " + resultMap);
        return resultMap;
    }
    // toMap function
    public Map<String, Object> toPutMap() {
        Map<String, Object> map = new HashMap<>();
        if (this.switchField != null) map.put("switch", this.switchField);
        if (this.slice_bytes != null) map.put("sliceBytes", this.slice_bytes);
        if (this.slice_type != null) map.put("sliceType", this.slice_type);
        return map;
    }
}
