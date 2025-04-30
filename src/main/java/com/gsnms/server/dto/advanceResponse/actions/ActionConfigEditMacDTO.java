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
public class ActionConfigEditMacDTO {
    @JsonProperty(value = "Switch")
    private Object switchField;

    @JsonProperty(value = "Edit Mac Source")
    private String edit_mac_src;

    @JsonProperty(value = "Edit Mac Destination")
    private String edit_mac_dst;

    @JsonProperty(value = "Edit Mac Type")
    private Object edit_mac_type;

    public ActionConfigEditMacDTO(Map<String, Object> obj) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.switchField = obj.getOrDefault("switch", 0);
        this.edit_mac_src = obj.getOrDefault("edit_mac_src", "").toString();
        this.edit_mac_dst = obj.getOrDefault("edit_mac_dst", "").toString();
        this.edit_mac_type = obj.getOrDefault("edit_mac_type", "").toString();

    }

    public Map<String, Object> toMap(Map<String, Object> dynamicAttributesvalue) {
        //System.out.println("dynamicAttributesvalue encap: " + dynamicAttributesvalue);
        Map<String, Object> resultMap = new HashMap<>();

        for (Map.Entry<String, Object> entry : dynamicAttributesvalue.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            //System.out.println("key & value" + key + "," + value);

            // Split the key if necessary and map the corresponding value
            if (key.equals("Switch")) {
                //System.out.println("switchfield");
                resultMap.put("switch", value);
            }else if (key.equals("Edit Mac Source")) {
                resultMap.put("edit_mac_src", value);
            }else if (key.equals("Edit Mac Destination")) {
                resultMap.put("edit_mac_dst", value);
            }else if (key.equals("Edit Mac Type")) {
                resultMap.put("edit_mac_type", value);
            }

        }
        //System.out.println("Result Map: " + resultMap);
        return resultMap;
    }
    // toMap function to convert DTO fields back to a Map
    public Map<String, Object> toPutMap() {
        Map<String, Object> map = new HashMap<>();
        if (this.switchField != null) map.put("switch", this.switchField);
        if (this.edit_mac_src != null) map.put("edit_mac_src", this.edit_mac_src);
        if (this.edit_mac_dst != null) map.put("edit_mac_dst", this.edit_mac_dst);
        if (this.edit_mac_type != null) map.put("edit_mac_type", this.edit_mac_type);
        return map;
    }

}
