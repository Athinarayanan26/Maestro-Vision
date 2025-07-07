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
public class ActionConfigEditDipDTO {
    @JsonProperty(value = "Switch")
    private Object switchField;

    @JsonProperty(value = "Edit Destination IpV4")
    private String edit_ipv4_dip;

    @JsonProperty(value = "Edit Destination IpV6")
    private String edit_ipv6_dip;

    @JsonProperty(value = "Edit Destination Ip Type")
    private Object edit_dip_type;

    public ActionConfigEditDipDTO(Map<String, Object> obj) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.switchField = obj.getOrDefault("switch", 0);
        this.edit_ipv4_dip = obj.getOrDefault("edit_ipv4_dip", "").toString();
        this.edit_ipv6_dip = obj.getOrDefault("edit_ipv6_dip", "").toString();
        this.edit_dip_type = obj.getOrDefault("edit_dip_type", "").toString();
    }

    public Map<String, Object> toMap(Map<String, Object> dynamicAttributesvalue) {
        Map<String, Object> resultMap = new HashMap<>();

        for (Map.Entry<String, Object> entry : dynamicAttributesvalue.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();

            // Split the key if necessary and map the corresponding value
            if (key.equals("Switch")) {
                resultMap.put("switch", value);
            }else if (key.equals("Edit Destination IpV4")) {
                resultMap.put("edit_ipv4_dip", value);
            }else if (key.equals("Edit Destination IpV6")) {
                resultMap.put("edit_ipv6_dip", value);
            }else if (key.equals("Edit Destination Ip Type")) {
                resultMap.put("edit_dip_type", value);
            }

        }
        return resultMap;
    }
    // toMap function to convert DTO fields back to a Map
    public Map<String, Object> toPutMap() {
        Map<String, Object> map = new HashMap<>();
        if (this.switchField != null) map.put("switch", this.switchField);
        if (this.edit_ipv4_dip != null) map.put("edit_ipv4_dip", this.edit_ipv4_dip);
        if (this.edit_ipv6_dip != null) map.put("edit_ipv6_dip", this.edit_ipv6_dip);
        if (this.edit_dip_type != null) map.put("edit_dip_type", this.edit_dip_type);
        return map;
    }
}
