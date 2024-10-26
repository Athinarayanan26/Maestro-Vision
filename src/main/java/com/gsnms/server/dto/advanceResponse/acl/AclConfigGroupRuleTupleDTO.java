package com.gsnms.server.dto.advanceResponse.acl;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;
import java.util.function.BiConsumer;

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

    public Map<String, Object> toMap(Map<String, Object> originalRuleCfg) {
        Map<String, Object> resultMap = new HashMap<>();
        System.out.println("======originalRuleCfg========"+originalRuleCfg);



        if (originalRuleCfg.containsKey("Dip") || this.dip != null) {
            resultMap.put("dip", originalRuleCfg.containsKey("Dip") ? originalRuleCfg.get("Dip") : this.dip);
        }
        if (originalRuleCfg.containsKey("Dip Mask") || this.dip_mask != null) {
            resultMap.put("dip_mask", originalRuleCfg.containsKey("Dip Mask") ? originalRuleCfg.get("Dip Mask") : this.dip_mask);
        }
        if (originalRuleCfg.containsKey("Dport Min") || this.dport_min != null) {
            resultMap.put("dport_min", originalRuleCfg.containsKey("Dport Min") ? originalRuleCfg.get("Dport Min") : this.dport_min);
        }
        if (originalRuleCfg.containsKey("Dport Max") || this.dport_max != null) {
            resultMap.put("dport_max", originalRuleCfg.containsKey("Dport Max") ? originalRuleCfg.get("Dport Max") : this.dport_max);
        }
        if (originalRuleCfg.containsKey("Proto Min") || this.proto_min != null) {
            resultMap.put("proto_min", originalRuleCfg.containsKey("Proto Min") ? originalRuleCfg.get("Proto Min") : this.proto_min);
        }
        if (originalRuleCfg.containsKey("Proto Max") || this.proto_max != null) {
            resultMap.put("proto_max", originalRuleCfg.containsKey("Proto Max") ? originalRuleCfg.get("Proto Max") : this.proto_max);
        }
        if (originalRuleCfg.containsKey("Sip") || this.sip != null) {
            resultMap.put("sip", originalRuleCfg.containsKey("Sip") ? originalRuleCfg.get("Sip") : this.sip);
        }
        if (originalRuleCfg.containsKey("Sip Mask") || this.sip_mask != null) {
            resultMap.put("sip_mask", originalRuleCfg.containsKey("Sip Mask") ? originalRuleCfg.get("Sip Mask") : this.sip_mask);
        }
        if (originalRuleCfg.containsKey("Sport Min") || this.sport_min != null) {
            resultMap.put("sport_min", originalRuleCfg.containsKey("Sport Min") ? originalRuleCfg.get("Sport Min") : this.sport_min);
        }
        if (originalRuleCfg.containsKey("Sport Max") || this.sport_max != null) {
            resultMap.put("sport_max", originalRuleCfg.containsKey("Sport Max") ? originalRuleCfg.get("Sport Max") : this.sport_max);
        }
        if (originalRuleCfg.containsKey("Vlan Min") || this.vlan_min != null) {
            resultMap.put("vlan_min", originalRuleCfg.containsKey("Vlan Min") ? originalRuleCfg.get("Vlan Min") : this.vlan_min);
        }
        if (originalRuleCfg.containsKey("Vlan Max") || this.vlan_max != null) {
            resultMap.put("vlan_max", originalRuleCfg.containsKey("Vlan Max") ? originalRuleCfg.get("Vlan Max") : this.vlan_max);
        }

        return resultMap;




    }

   /* public Map<String, Object> toMap(Map<String, Object> originalRuleCfg) {
        Map<String, Object> resultMap = new HashMap<>();
        System.out.println("======originalRuleCfg========" + originalRuleCfg);

        // Utility function for putting values in the map only if they're not null
        BiConsumer<String, Object> safePut = (key, value) -> {
            System.out.println("Putting key: " + key + ", value: " + value);
            if (value != null) {
                resultMap.put(key, value);
            } else {
                System.out.println("Null value for key: " + key);
            }
        };

        // Dip field
        System.out.println("Dip: originalRuleCfg.containsKey('Dip') = " + originalRuleCfg.containsKey("Dip") + ", this.dip = " + this.dip);
        safePut.accept("dip", originalRuleCfg.containsKey("Dip") ? originalRuleCfg.get("Dip") : this.dip);

        // Dip Mask field
        System.out.println("Dip Mask: originalRuleCfg.containsKey('Dip Mask') = " + originalRuleCfg.containsKey("Dip Mask") + ", this.dip_mask = " + this.dip_mask);
        if (originalRuleCfg.containsKey("Dip Mask")) {
            Object dipMask = originalRuleCfg.get("Dip Mask");
            if (dipMask instanceof Integer || dipMask == null) {
                safePut.accept("dip_mask", dipMask);  // Ensure we're adding Integer or null safely
            } else {
                System.out.println("Dip Mask is not of expected type Integer, found: " + dipMask.getClass());
            }
        } else {
            safePut.accept("dip_mask", this.dip_mask);
        }

        // Dport Min field
        System.out.println("Dport Min: originalRuleCfg.containsKey('Dport Min') = " + originalRuleCfg.containsKey("Dport Min") + ", this.dport_min = " + this.dport_min);
        if (originalRuleCfg.containsKey("Dport Min")) {
            Object dportMin = originalRuleCfg.get("Dport Min");
            if (dportMin instanceof Integer || dportMin == null) {
                safePut.accept("dport_min", dportMin);
            } else {
                System.out.println("Dport Min is not of expected type Integer, found: " + dportMin.getClass());
            }
        } else {
            safePut.accept("dport_min", this.dport_min);
        }

        // Continue logging for all other fields similarly
        // Handle Vlan Min and Vlan Max fields similarly

        System.out.println("Returning resultMap: " + resultMap);
        return resultMap;
    }*/

}
