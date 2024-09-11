package com.gsnms.server.dto.advanceResponse.actions;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.Map;

public class ActionConfigVxlanDTO {
    @JsonProperty(value = "Switch")
    private Object switchField;

    @JsonProperty(value = "vxlan_dmac")
    private String vxlanDmac;

    @JsonProperty(value = "vxlan_dip")
    private String vxlanDip;

    @JsonProperty(value = "vxlan_dport")
    private String vxlanDport;

    @JsonProperty(value = "vxlan_vni")
    private Object vxlanVni;

    @JsonProperty(value = "vxlan_dscp")
    private Object vxlanDscp;

    public ActionConfigVxlanDTO(Map<String, Object> obj) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.switchField = obj.getOrDefault("switch", "");
        this.vxlanDmac = obj.containsKey("vxlanDmac") ? advanceCommonUtils.convertToString(obj.get("vxlanDmac")) : "";
        this.vxlanDip = obj.containsKey("vxlanDip") ? advanceCommonUtils.convertToString(obj.get("vxlanDip")) : "";
        this.vxlanDport = obj.containsKey("vxlanDport") ? advanceCommonUtils.convertToString(obj.get("vxlanDport")) : "";
        this.vxlanVni = obj.getOrDefault("vxlan_vni", "");
        this.vxlanDscp = obj.getOrDefault("vxlan_dscp", "");
    }
}
