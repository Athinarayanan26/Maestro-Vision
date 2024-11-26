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
public class ActionConfigSampleDTO {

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

    public ActionConfigSampleDTO    (Map<String, Object> obj) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.switchField = obj.getOrDefault("Switch", "");  // using 'switchField' instead of 'switch'
        this.sample_output_mode = obj.containsKey("Sample Output Mode") ? advanceCommonUtils.convertToString(obj.get("sample_output_mode")) : "";

        this.sample_output_layer_type = obj.containsKey("Sample Output Layer Type") ? advanceCommonUtils.convertToString(obj.get("sample_output_layer_type")) : "";

        this.sample_output_interval_start = obj.getOrDefault("Sample Output Interval Start", "");
        this.sample_output_interval_end = obj.getOrDefault("Sample Output Interval End", "");
        this.sample_output_interval_base = obj.getOrDefault("Sample Output Interval Base", "");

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
            }
            if (key.equals("Sample Output Mode")) {
                System.out.println("sample_output_mode");
                resultMap.put("sample_output_mode", value);
            } else if (key.equals("Sample Output Layer Type")) {
                resultMap.put("sample_output_layer_mode", value);
            } else if (key.equals("Sample Output Interval End")) {
                resultMap.put("sample_output_interval_end", value);
            }else if (key.equals("Sample Output Interval Base")) {
                resultMap.put("sample_output_interval_Base", value);
            }else if (key.equals("Sample Output Interval Start")) {
                resultMap.put("sample_output_interval_start", value);
            }

        }
        System.out.println("Result Map: " + resultMap);
        return resultMap;

    }
    // toMap function to convert the DTO back to a Map
    public Map<String, Object> toPutMap() {
        Map<String, Object> map = new HashMap<>();
        System.out.println("sample action");
        if (this.switchField != null) map.put("switch", this.switchField);
        if (this.sample_output_mode != null) map.put("sample_output_mode", this.sample_output_mode);
        if (this.sample_output_layer_type != null) map.put("sample_output_layer_type", this.sample_output_layer_type);
        if (this.sample_output_interval_start != null)
            map.put("sample_output_interval_start", this.sample_output_interval_start);
        if (this.sample_output_interval_end != null)
            map.put("sample_output_interval_end", this.sample_output_interval_end);
        if (this.sample_output_interval_base != null)
            map.put("sample_output_interval_base", this.sample_output_interval_base);
        return map;
    }


}
