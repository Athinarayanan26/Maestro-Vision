package com.gsnms.server.dto.advanceResponse.actions;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.Map;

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
}
