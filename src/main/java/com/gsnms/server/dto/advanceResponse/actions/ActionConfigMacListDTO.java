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
public class ActionConfigMacListDTO {

    @JsonProperty(value = "Switch")
    private Object switchField; // Renamed 'switch' to 'switchField' to avoid conflict with Java keyword

    @JsonProperty(value = "Mac Tag Port Type")
    private Object mac_tag_port_type;

    @JsonProperty(value = "Mac Tag Region")
    private Object mac_tag_region;

    @JsonProperty(value = "Mac Tag Small Province")
    private Object mac_tag_small_province;

    @JsonProperty(value = "Mac Tag Big Province")
    private Object mac_tag_big_province;

    public ActionConfigMacListDTO(Map<String, Object> obj) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.switchField = obj.getOrDefault("switch", 0);  // using 'switchField' instead of 'switch'
        this.mac_tag_port_type = obj.getOrDefault("mac_tag_port_type", 0);
        this.mac_tag_region = obj.getOrDefault("mac_tag_region", 0);
        this.mac_tag_small_province = obj.getOrDefault("mac_tag_small_province", 0);
        this.mac_tag_big_province = obj.getOrDefault("mac_tag_big_province", 0);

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
            }
            if (key.equals("Mac Tag Port Type")) {
                //System.out.println("sample_output_mode");
                resultMap.put("mac_tag_port_type", value);
            } else if (key.equals("Mac Tag Region")) {
                resultMap.put("mac_tag_region", value);
            } else if (key.equals("Mac Tag Small Province")) {
                resultMap.put("mac_tag_small_province", value);
            }else if (key.equals("Mac Tag Big Province")) {
                resultMap.put("mac_tag_big_province", value);
            }

        }
        //System.out.println("Result Map: " + resultMap);
        return resultMap;

    }
    // toMap function to convert the DTO back to a Map
    public Map<String, Object> toPutMap() {
        Map<String, Object> map = new HashMap<>();
        if (this.switchField != null) map.put("switch", this.switchField);
        if (this.mac_tag_port_type != null) map.put("mac_tag_port_type", this.mac_tag_port_type);
        if (this.mac_tag_region != null) map.put("mac_tag_region", this.mac_tag_region);
        if (this.mac_tag_small_province != null)
            map.put("mac_tag_small_province", this.mac_tag_small_province);
        if (this.mac_tag_big_province != null)
            map.put("mac_tag_big_province", this.mac_tag_big_province);
        return map;
    }
}
