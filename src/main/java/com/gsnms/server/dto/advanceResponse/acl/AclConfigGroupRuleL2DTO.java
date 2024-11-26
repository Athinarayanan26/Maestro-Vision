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

    @JsonProperty(value = "Dmac")
    private String dmac;

    @JsonProperty(value = "Smac")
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
        this.dmac = (String) listRuleTypeObj.getOrDefault("dmac", listRuleTypeObj.get("Dmac"));
        this.smac = (String) listRuleTypeObj.getOrDefault("smac", listRuleTypeObj.get("Smac"));
        this.ether_type = (String) listRuleTypeObj.getOrDefault("ether_type", listRuleTypeObj.get("Ether Type"));
        this.vlan_l1 = (Integer) listRuleTypeObj.getOrDefault("vlan_l1", listRuleTypeObj.get("Vlan L1"));
        this.vlan_l2 = (Integer) listRuleTypeObj.getOrDefault("vlan_l2", listRuleTypeObj.get("Vlan L2"));
        this.vlan_l3 = (Integer) listRuleTypeObj.getOrDefault("vlan_l3", listRuleTypeObj.get("Vlan L3"));
        this.vlan_l4 = (Integer) listRuleTypeObj.getOrDefault("vlan_l4", listRuleTypeObj.get("Vlan L4"));
    }

    public Map<String, Object> toMap(Map<String, Object> originalRuleCfg) {
        System.out.println("originalRuleCfg"+originalRuleCfg);

        System.out.println("entering");
        Map<String, Object> resultMap = new HashMap<>();
        if (originalRuleCfg.containsKey("Dmac") || this.dmac != null) {
            resultMap.put("dmac", originalRuleCfg.containsKey("Dmac") ? originalRuleCfg.get("Dmac") : this.dmac);
        }

        if (originalRuleCfg.containsKey("Smac") || this.smac != null) {
            resultMap.put("smac", originalRuleCfg.containsKey("Smac") ? originalRuleCfg.get("Smac") : this.smac);
        }

        if (originalRuleCfg.containsKey("Ether Type") || this.ether_type != null) {
            resultMap.put("ether_type", originalRuleCfg.containsKey("Ether Type") ? originalRuleCfg.get("Ether Type") : this.ether_type);
        }

        if (originalRuleCfg.containsKey("Vlan L1") || this.vlan_l1 != 0) {
            resultMap.put("vlan_l1", originalRuleCfg.containsKey("Vlan L1") ? originalRuleCfg.get("Vlan L1") : this.vlan_l1);
        }

        if (originalRuleCfg.containsKey("Vlan L2") || this.vlan_l2 != 0) {
            resultMap.put("vlan_l2", originalRuleCfg.containsKey("Vlan L2") ? originalRuleCfg.get("Vlan L2") : this.vlan_l2);
        }

        if (originalRuleCfg.containsKey("Vlan L3") || this.vlan_l3 != 0) {
            resultMap.put("vlan_l3", originalRuleCfg.containsKey("Vlan L3") ? originalRuleCfg.get("Vlan L3") : this.vlan_l3);
        }

        if (originalRuleCfg.containsKey("Vlan L4") || this.vlan_l4 != 0) {
            resultMap.put("vlan_l4", originalRuleCfg.containsKey("Vlan L4") ? originalRuleCfg.get("Vlan L4") : this.vlan_l4);
        }

        System.out.println("mappppp"+resultMap);
        return resultMap;
    }

//    public Map<String, Object> toMap(Map<String, Object> originalRuleCfg) {
//        if (originalRuleCfg == null) {
//            System.err.println("OriginalRuleCfg is null.");
//            originalRuleCfg = new HashMap<>();
//        }
//
//        System.out.println("OriginalRuleCfg type: " + originalRuleCfg.getClass().getName());
//
//        Map<String, Object> resultMap = new HashMap<>();
//
//        if (this.dmac != null) {
//            resultMap.put("dmac", originalRuleCfg.getOrDefault("Dmac", this.dmac));
//        }
//
//        if (this.smac != null) {
//            resultMap.put("smac", originalRuleCfg.getOrDefault("Smac", this.smac));
//        }
//
//        if (this.ether_type != null) {
//            resultMap.put("ether_type", originalRuleCfg.getOrDefault("Ether Type", this.ether_type));
//        }
//
//        if (this.vlan_l1 != null) {
//            resultMap.put("vlan_l1", originalRuleCfg.getOrDefault("Vlan L1", this.vlan_l1));
//        }
//
//        if (this.vlan_l2 != null) {
//            resultMap.put("vlan_l2", originalRuleCfg.getOrDefault("Vlan L2", this.vlan_l2));
//        }
//
//        if (this.vlan_l3 != null) {
//            resultMap.put("vlan_l3", originalRuleCfg.getOrDefault("Vlan L3", this.vlan_l3));
//        }
//
//        if (this.vlan_l4 != null) {
//            resultMap.put("vlan_l4", originalRuleCfg.getOrDefault("Vlan L4", this.vlan_l4));
//        }
//
//        System.out.println("Result Map: " + resultMap);
//        return resultMap;
//    }

}
