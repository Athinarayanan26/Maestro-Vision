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
public class ActionConfigStripDTO {
    @JsonProperty(value = "Switch")
    private Object switchField;

    @JsonProperty(value = "stripTypeOfOffset")
    private String strip_type_of_offset ;

    @JsonProperty(value = "stripOffset")
    private String strip_offset ;

    @JsonProperty(value = "stripLength")
    private String strip_length;

    public ActionConfigStripDTO(Map<String, Object> obj) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.switchField = obj.getOrDefault("switch", "");
        this.strip_type_of_offset = obj.containsKey("stripTypeOfOffset") ? advanceCommonUtils.convertToString(obj.get("stripTypeOfOffset")) : "";
        this.strip_offset = obj.containsKey("stripOffset") ? advanceCommonUtils.convertToString(obj.get("stripOffset")) : "";
        this.strip_length = obj.containsKey("stripLength") ? advanceCommonUtils.convertToString(obj.get("stripLength")) : "";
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
            if (key.equals("tenantVni")) {
                System.out.println("sample_output_mode");
                resultMap.put("tenant_vni", value);
            } else if (key.equals("StripTypeOfOffset")) {
                resultMap.put("strip_type_of_offset", value);
            }else if (key.equals("StripOffset")) {
                resultMap.put("strip_offset", value);
            }else if (key.equals("StripLength")) {
                resultMap.put("strip_length", value);
            }

        }
        System.out.println("Result Map: " + resultMap);
        return resultMap;
    }
    public Map<String, Object> toPutMap() {
        Map<String, Object> map = new HashMap<>();
        if (this.switchField != null) map.put("switch", this.switchField);
        if (this.strip_type_of_offset != null) map.put("stripTypeOfOffset", this.strip_type_of_offset);
        if (this.strip_offset != null) map.put("stripOffset", this.strip_offset);
        if (this.strip_length != null) map.put("stripLength", this.strip_length);
        return map;
    }


}
