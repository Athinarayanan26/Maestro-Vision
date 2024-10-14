package com.gsnms.server.dto.advanceResponse.acl;

import java.util.Map;
import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class AclConfigGroupRuleL2DTO {

    @JsonProperty(value = "Dmac")
    private String dmac;

    @JsonProperty(value = "Smac")
    private String smac;

    @JsonProperty(value = "Ether Type")
    private String ether_type;

    @JsonProperty(value = "Vlan L1")
    private int vlan_l1;

    @JsonProperty(value = "Vlan L2")
    private int vlan_l2;

    @JsonProperty(value = "Vlan L3")
    private int vlan_l3;

    @JsonProperty(value = "Vlan L4")
    private int vlan_l4;

    // Constructor to set the values using getOrDefault
    public AclConfigGroupRuleL2DTO(Map<String, Object> listRuleTypeObj) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils( );
        this.dmac = listRuleTypeObj.containsKey("dmac") ? advanceCommonUtils.convertToString(listRuleTypeObj.get("dmac")) : "";
        this.smac = listRuleTypeObj.containsKey("smac") ? advanceCommonUtils.convertToString(listRuleTypeObj.get("smac")) : "";
        this.ether_type = listRuleTypeObj.containsKey("ether_type") ? advanceCommonUtils.convertToString(listRuleTypeObj.get("ether_type")) : "";
        this.vlan_l1 = listRuleTypeObj.containsKey("vlan_l1") ? advanceCommonUtils.convertToInt(listRuleTypeObj.get("vlan_l1")) : null;
        this.vlan_l2 = listRuleTypeObj.containsKey("vlan_l2") ? advanceCommonUtils.convertToInt(listRuleTypeObj.get("vlan_l2")) : null;
        this.vlan_l3 = listRuleTypeObj.containsKey("vlan_l3") ? advanceCommonUtils.convertToInt(listRuleTypeObj.get("vlan_l3")) : null;
        this.vlan_l4 = listRuleTypeObj.containsKey("vlan_l4") ? advanceCommonUtils.convertToInt(listRuleTypeObj.get("vlan_l4")) : null;

    }

    public AclConfigGroupRuleL2DTO(Map<String, Object> listRuleTypeObj, String isupdate) {
        this.dmac = (String) listRuleTypeObj.getOrDefault("dmac", listRuleTypeObj.get("Dmac"));
        this.smac = (String) listRuleTypeObj.getOrDefault("smac", listRuleTypeObj.get("Smac"));
        this.ether_type = (String) listRuleTypeObj.getOrDefault("ether_type", listRuleTypeObj.get("Ether Type"));
        this.vlan_l1 = (Integer) listRuleTypeObj.getOrDefault("vlan_l1", listRuleTypeObj.get("Vlan L1"));
        this.vlan_l2 = (Integer) listRuleTypeObj.getOrDefault("vlan_l2", listRuleTypeObj.get("Vlan L2"));
        this.vlan_l3 = (Integer) listRuleTypeObj.getOrDefault("vlan_l3", listRuleTypeObj.get("Vlan L3"));
        this.vlan_l4 = (Integer) listRuleTypeObj.getOrDefault("vlan_l4", listRuleTypeObj.get("Vlan L4"));
    }

}
