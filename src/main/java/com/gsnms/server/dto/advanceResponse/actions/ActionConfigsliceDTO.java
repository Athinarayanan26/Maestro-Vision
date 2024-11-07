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
        if (this.sliceBytes != null) map.put("slice_bytes", this.sliceBytes);
        if (this.sliceType != null) map.put("slice_type", this.sliceType);
        return map;
    }
}
