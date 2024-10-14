package com.gsnms.server.dto.advanceResponse.acl;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
//@AllArgsConstructor
@NoArgsConstructor
public class AclConfigGroupRuleTupleDTO {

    @JsonProperty(value = "Dip")
    private String dip;
    @JsonProperty(value = "Dip Mask")
    private Integer dip_mask;
    @JsonProperty(value = "Dport Min")
    private Integer dport_min;

    @JsonProperty(value = "Dport Max")
    private Integer dport_max;
    @JsonProperty(value = "Proto Min")
    private Integer proto_min;

    @JsonProperty(value = "Proto Max")
    private Integer proto_max;
    @JsonProperty(value = "Sip")
    private String sip;

    @JsonProperty(value = "Sip Mask")
    private Integer sip_mask;

    @JsonProperty(value = "Sport Min")
    private Integer sport_min;

    @JsonProperty(value = "Sport Max")
    private Integer sport_max;

    @JsonProperty(value = "Vlan Min")
    private Integer vlan_min;

    @JsonProperty(value = "Vlan Max")
    private Integer vlan_max;

    // Constructor to set the values using getOrDefault
    public AclConfigGroupRuleTupleDTO(Map<String, Object> listRuleTypeObj) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.sip = listRuleTypeObj.containsKey("sip") ? advanceCommonUtils.convertToString(listRuleTypeObj.get("sip")) : "";
        this.sip_mask = listRuleTypeObj.containsKey("sip_mask") ? advanceCommonUtils.convertToInt(listRuleTypeObj.get("sip_mask")) : null;
        this.dip = listRuleTypeObj.containsKey("dip") ? advanceCommonUtils.convertToString(listRuleTypeObj.get("dip")) : "";
        this.dip_mask = listRuleTypeObj.containsKey("dip_mask") ? advanceCommonUtils.convertToInt(listRuleTypeObj.get("dip_mask")) : null;
        this.proto_min = listRuleTypeObj.containsKey("proto_min") ? advanceCommonUtils.convertToInt(listRuleTypeObj.get("proto_min")) : null;
        this.proto_max = listRuleTypeObj.containsKey("proto_max") ? advanceCommonUtils.convertToInt(listRuleTypeObj.get("proto_max")) : null;
        this.sport_min = listRuleTypeObj.containsKey("sport_min") ? advanceCommonUtils.convertToInt(listRuleTypeObj.get("sport_min")) : null;
        this.sport_max = listRuleTypeObj.containsKey("sport_max") ? advanceCommonUtils.convertToInt(listRuleTypeObj.get("sport_max")) : null;
        this.dport_min = listRuleTypeObj.containsKey("dport_min") ? advanceCommonUtils.convertToInt(listRuleTypeObj.get("dport_min")) : null;
        this.dport_max = listRuleTypeObj.containsKey("dport_max") ? advanceCommonUtils.convertToInt(listRuleTypeObj.get("dport_max")) : null;
        this.vlan_min = listRuleTypeObj.containsKey("vlan_min") ? advanceCommonUtils.convertToInt(listRuleTypeObj.get("vlan_min")) : null;
        this.vlan_max = listRuleTypeObj.containsKey("vlan_max") ? advanceCommonUtils.convertToInt(listRuleTypeObj.get("vlan_max")) : null;


    }

    public AclConfigGroupRuleTupleDTO(Map<String, Object> listRuleTypeObj, String isUpdate) {
        this.dip = (String) listRuleTypeObj.getOrDefault("dip", listRuleTypeObj.get("Dip"));
        this.dip_mask = (Integer) listRuleTypeObj.getOrDefault("dip_mask", listRuleTypeObj.get("Dip Mask"));
        this.dport_max = (Integer) listRuleTypeObj.getOrDefault("dport_max", listRuleTypeObj.get("Dport Max"));
        this.dport_min = (Integer) listRuleTypeObj.getOrDefault("dport_min", listRuleTypeObj.get("Dport Min"));
        this.proto_max = (Integer) listRuleTypeObj.getOrDefault("proto_max", listRuleTypeObj.get("Proto Max"));
        this.proto_min = (Integer) listRuleTypeObj.getOrDefault("proto_min", listRuleTypeObj.get("Proto Min"));
        this.sip = (String) listRuleTypeObj.getOrDefault("sip", listRuleTypeObj.get("Sip"));
        this.sip_mask = (Integer) listRuleTypeObj.getOrDefault("sip_mask", listRuleTypeObj.get("Sip Mask"));
        this.sport_max = (Integer) listRuleTypeObj.getOrDefault("sport_max", listRuleTypeObj.get("Sport Max"));
        this.sport_min = (Integer) listRuleTypeObj.getOrDefault("sport_min", listRuleTypeObj.get("Sport Min"));
        this.vlan_max = (Integer) listRuleTypeObj.getOrDefault("vlan_max", listRuleTypeObj.get("Vlan Max"));
        this.vlan_min = (Integer) listRuleTypeObj.getOrDefault("vlan_min", listRuleTypeObj.get("Vlan Min"));


    }


}
