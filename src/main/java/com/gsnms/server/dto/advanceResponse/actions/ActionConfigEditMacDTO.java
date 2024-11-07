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

    @JsonProperty(value = "tenant_vni")
    private String tenantVni;

    @JsonProperty(value = "tenant_id")
    private String tenantId;

    @JsonProperty(value = "edit_mac_src")
    private String editMacSrc;

    @JsonProperty(value = "edit_mac_dst")
    private String editMacDst;

    @JsonProperty(value = "edit_mac_type")
    private Object editMacType;
    public ActionConfigEditMacDTO(Map<String, Object> obj) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.switchField = obj.getOrDefault("switch", "");
        this.tenantVni = obj.containsKey("tenantVni") ? advanceCommonUtils.convertToString(obj.get("tenantVni")) : "";
        this.tenantId = obj.containsKey("tenantId") ? advanceCommonUtils.convertToString(obj.get("tenantId")) : "";
        this.editMacSrc = obj.containsKey("editMacSrc") ? advanceCommonUtils.convertToString(obj.get("editMacSrc")) : "";
        this.editMacDst = obj.containsKey("editMacDst") ? advanceCommonUtils.convertToString(obj.get("editMacDst")) : "";
        this.editMacType = obj.containsKey("editMacType") ? advanceCommonUtils.convertToString(obj.get("editMacType")) : "";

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
            } else if (key.equals("tenantId")) {
                resultMap.put("tenant_id", value);
            }else if (key.equals("editMacSrc")) {
                resultMap.put("edit_mac_src", value);
            }else if (key.equals("editMacDst")) {
                resultMap.put("edit_mac_dst", value);
            }else if (key.equals("editMacType")) {
                resultMap.put("edit_mac_type", value);
            }

        }
        System.out.println("Result Map: " + resultMap);
        return resultMap;
    }
    // toMap function to convert DTO fields back to a Map
    public Map<String, Object> toPutMap() {
        Map<String, Object> map = new HashMap<>();
        if (this.switchField != null) map.put("switch", this.switchField);
        if (this.tenantVni != null) map.put("tenant_vni", this.tenantVni);
        if (this.tenantId != null) map.put("tenant_id", this.tenantId);
        if (this.editMacSrc != null) map.put("edit_mac_src", this.editMacSrc);
        if (this.editMacDst != null) map.put("edit_mac_dst", this.editMacDst);
        if (this.editMacType != null) map.put("edit_mac_type", this.editMacType);
        return map;
    }

}
