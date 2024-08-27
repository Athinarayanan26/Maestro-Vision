package com.gsnms.server.dto.advanceResponse.acl;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.Map;

public class AclConfigGroupRuleTupleDTO {

    @JsonProperty(value = "Sip")
    private String sip;

    @JsonProperty(value = "Sip Mask")
    private Object sip_mask;

    @JsonProperty(value = "Dip")
    private Object dip;

    @JsonProperty(value = "Dip Mask")
    private Object dip_mask;

    @JsonProperty(value = "Proto Min")
    private Object proto_min;

    @JsonProperty(value = "Proto Max")
    private Object proto_max;

    @JsonProperty(value = "Sport Min")
    private Object sport_min;

    @JsonProperty(value = "Sport Max")
    private Object sport_max;

    @JsonProperty(value = "Dport Min")
    private Object dport_min;

    @JsonProperty(value = "Dport Max")
    private String dport_max;

    @JsonProperty(value = "Vlan Min")
    private Object vlan_min;

    @JsonProperty(value = "Vlan Max")
    private Object vlan_max;

    // Constructor to set the values using getOrDefault
    public AclConfigGroupRuleTupleDTO(Map<String, Object> listRuleTypeObj) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.sip = listRuleTypeObj.containsKey("sip") ?advanceCommonUtils.convertToString(listRuleTypeObj.get("sip")) : "";
        this.sip_mask = listRuleTypeObj.getOrDefault("sip_mask", "");
        this.dip = listRuleTypeObj.getOrDefault("dip", "");
        this.dip_mask = listRuleTypeObj.getOrDefault("dip_mask", "");
        this.proto_min = listRuleTypeObj.getOrDefault("proto_min", "");
        this.proto_max = listRuleTypeObj.getOrDefault("proto_max", "");
        this.sport_min = listRuleTypeObj.getOrDefault("sport_min", "");
        this.sport_max = listRuleTypeObj.getOrDefault("sport_max", "");
        this.dport_min = listRuleTypeObj.getOrDefault("dport_min", "");
        this.dport_max = listRuleTypeObj.containsKey("dport_max") ?advanceCommonUtils.convertToString(listRuleTypeObj.get("dport_max")) : "";
        this.vlan_min = listRuleTypeObj.getOrDefault("vlan_min", "");
        this.vlan_max = listRuleTypeObj.getOrDefault("vlan_max", "");
    }

}
