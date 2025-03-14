package com.gsnms.server.dto.advanceResponse.acl;

import java.util.HashMap;
import java.util.Map;
import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor

@JsonInclude(JsonInclude.Include.NON_NULL)
public class AclConfigGroupRuleL2DTO {

    @JsonProperty(value = "Destination Mac")
    private String dmac;

    @JsonProperty(value = "Source Mac")
    private String smac;

    @JsonProperty(value = "Ether Type")
    private String ether_type;

    @JsonProperty(value = "Vlan L1")
    private Integer vlan_l1;

    @JsonProperty(value = "Vlan L2")
    private Integer vlan_l2;

    @JsonProperty(value = "Vlan L3")
    private Integer vlan_l3;

    @JsonProperty(value = "Vlan L4")
    private Integer vlan_l4;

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
        this.dmac = (String) listRuleTypeObj.getOrDefault("dmac", listRuleTypeObj.get("Destination Mac"));
        this.smac = (String) listRuleTypeObj.getOrDefault("smac", listRuleTypeObj.get("Source Mac"));
        this.ether_type = (String) listRuleTypeObj.getOrDefault("ether_type", listRuleTypeObj.get("Ether Type"));
        this.vlan_l1 = (Integer) listRuleTypeObj.getOrDefault("vlan_l1", listRuleTypeObj.get("Vlan L1"));
        this.vlan_l2 = (Integer) listRuleTypeObj.getOrDefault("vlan_l2", listRuleTypeObj.get("Vlan L2"));
        this.vlan_l3 = (Integer) listRuleTypeObj.getOrDefault("vlan_l3", listRuleTypeObj.get("Vlan L3"));
        this.vlan_l4 = (Integer) listRuleTypeObj.getOrDefault("vlan_l4", listRuleTypeObj.get("Vlan L4"));
    }

    public Map<String, Object> toMap(Map<String, Object> originalRuleCfg) {

        Map<String, Object> resultMap = new HashMap<>();
        if (originalRuleCfg.containsKey("Destination Mac")) {
            resultMap.put("dmac", originalRuleCfg.get("Destination Mac"));
        }

        if (originalRuleCfg.containsKey("Source Mac")) {
            resultMap.put("smac", originalRuleCfg.get("Source Mac"));
        }

        if (originalRuleCfg.containsKey("Ether Type")) {
            resultMap.put("ether_type", originalRuleCfg.get("Ether Type"));
        }

        if (originalRuleCfg.containsKey("Vlan L1")) {
            resultMap.put("vlan_l1", originalRuleCfg.get("Vlan L1"));
        }

        if (originalRuleCfg.containsKey("Vlan L2")) {
            resultMap.put("vlan_l2", originalRuleCfg.get("Vlan L2"));
        }

        if (originalRuleCfg.containsKey("Vlan L3")) {
            resultMap.put("vlan_l3", originalRuleCfg.get("Vlan L3"));
        }

        if (originalRuleCfg.containsKey("Vlan L4")) {
            resultMap.put("vlan_l4", originalRuleCfg.get("Vlan L4"));
        }
        return resultMap;
    }

}
