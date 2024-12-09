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

    @JsonProperty(value = "Destination Ip")
    private String dip;
    @JsonProperty(value = "Destination Ip Mask")
    private Integer dip_mask;
    @JsonProperty(value = "Destination Port Min")
    private Integer dport_min;

    @JsonProperty(value = "Destionation Port Max")
    private Integer dport_max;
    @JsonProperty(value = "Proto Min")
    private Integer proto_min;

    @JsonProperty(value = "Proto Max")
    private Integer proto_max;
    @JsonProperty(value = "Source Ip")
    private String sip;

    @JsonProperty(value = "Source Ip Mask")
    private Integer sip_mask;

    @JsonProperty(value = "Source Port Min")
    private Integer sport_min;

    @JsonProperty(value = "Source Port Max")
    private Integer sport_max;

    @JsonProperty(value = "Vlan Min")
    private Integer vlan_min;

    @JsonProperty(value = "Vlan Max")
    private Integer vlan_max;

    // Constructor to set the values using getOrDefault
    public AclConfigGroupRuleTupleDTO(Map<String, Object> listRuleTypeObj) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.sip = listRuleTypeObj.containsKey("sip") ? advanceCommonUtils.convertToString(listRuleTypeObj.get("sip")) : "";
        this.sip_mask = listRuleTypeObj.containsKey("sip_mask") ? advanceCommonUtils.convertToInt(listRuleTypeObj.get("sip_mask")) : 0;
        this.dip = listRuleTypeObj.containsKey("dip") ? advanceCommonUtils.convertToString(listRuleTypeObj.get("dip")) : "";
        this.dip_mask = listRuleTypeObj.containsKey("dip_mask") ? advanceCommonUtils.convertToInt(listRuleTypeObj.get("dip_mask")) : 0;
        this.proto_min = listRuleTypeObj.containsKey("proto_min") ? advanceCommonUtils.convertToInt(listRuleTypeObj.get("proto_min")) : 0;
        this.proto_max = listRuleTypeObj.containsKey("proto_max") ? advanceCommonUtils.convertToInt(listRuleTypeObj.get("proto_max")) : 0;
        this.sport_min = listRuleTypeObj.containsKey("sport_min") ? advanceCommonUtils.convertToInt(listRuleTypeObj.get("sport_min")) : 0;
        this.sport_max = listRuleTypeObj.containsKey("sport_max") ? advanceCommonUtils.convertToInt(listRuleTypeObj.get("sport_max")) : 0;
        this.dport_min = listRuleTypeObj.containsKey("dport_min") ? advanceCommonUtils.convertToInt(listRuleTypeObj.get("dport_min")) : 0;
        this.dport_max = listRuleTypeObj.containsKey("dport_max") ? advanceCommonUtils.convertToInt(listRuleTypeObj.get("dport_max")) : 0;
        this.vlan_min = listRuleTypeObj.containsKey("vlan_min") ? advanceCommonUtils.convertToInt(listRuleTypeObj.get("vlan_min")) : 0;
        this.vlan_max = listRuleTypeObj.containsKey("vlan_max") ? advanceCommonUtils.convertToInt(listRuleTypeObj.get("vlan_max")) : 0;

//        this.dip = (String) listRuleTypeObj.getOrDefault("dip", listRuleTypeObj.get("Destination Ip"));
//        this.dip_mask = (Integer) listRuleTypeObj.getOrDefault("dip_mask", listRuleTypeObj.get("Destination Ip Mask"));
//        this.dport_max = (Integer) listRuleTypeObj.getOrDefault("dport_max", listRuleTypeObj.get("Destination Port Max"));
//        this.dport_min = (Integer) listRuleTypeObj.getOrDefault("dport_min", listRuleTypeObj.get("Destination Port Min"));
//        this.proto_max = (Integer) listRuleTypeObj.getOrDefault("proto_max", listRuleTypeObj.get("Proto Max"));
//        this.proto_min = (Integer) listRuleTypeObj.getOrDefault("proto_min", listRuleTypeObj.get("Proto Min"));
//        this.sip = (String) listRuleTypeObj.getOrDefault("sip", listRuleTypeObj.get("Source Ip"));
//        this.sip_mask = (Integer) listRuleTypeObj.getOrDefault("sip_mask", listRuleTypeObj.get("Source Ip Mask"));
//        this.sport_max = (Integer) listRuleTypeObj.getOrDefault("sport_max", listRuleTypeObj.get("Source Port Max"));
//        this.sport_min = (Integer) listRuleTypeObj.getOrDefault("sport_min", listRuleTypeObj.get("Source Port Min"));
//        this.vlan_max = (Integer) listRuleTypeObj.getOrDefault("vlan_max", listRuleTypeObj.get("Vlan Max"));
//        this.vlan_min = (Integer) listRuleTypeObj.getOrDefault("vlan_min", listRuleTypeObj.get("Vlan Min"));
    }

    public AclConfigGroupRuleTupleDTO(Map<String, Object> listRuleTypeObj, String isUpdate) {
        this.dip = (String) listRuleTypeObj.getOrDefault("dip", listRuleTypeObj.get("Destination Ip"));
        this.dip_mask = (Integer) listRuleTypeObj.getOrDefault("dip_mask", listRuleTypeObj.get("Destination Ip Mask"));
        this.dport_max = (Integer) listRuleTypeObj.getOrDefault("dport_max", listRuleTypeObj.get("Destination Port Max"));
        this.dport_min = (Integer) listRuleTypeObj.getOrDefault("dport_min", listRuleTypeObj.get("Destination Port Min"));
        this.proto_max = (Integer) listRuleTypeObj.getOrDefault("proto_max", listRuleTypeObj.get("Proto Max"));
        this.proto_min = (Integer) listRuleTypeObj.getOrDefault("proto_min", listRuleTypeObj.get("Proto Min"));
        this.sip = (String) listRuleTypeObj.getOrDefault("sip", listRuleTypeObj.get("Source Ip"));
        this.sip_mask = (Integer) listRuleTypeObj.getOrDefault("sip_mask", listRuleTypeObj.get("Source Ip Mask"));
        this.sport_max = (Integer) listRuleTypeObj.getOrDefault("sport_max", listRuleTypeObj.get("Source Port Max"));
        this.sport_min = (Integer) listRuleTypeObj.getOrDefault("sport_min", listRuleTypeObj.get("Source Port Min"));
        this.vlan_max = (Integer) listRuleTypeObj.getOrDefault("vlan_max", listRuleTypeObj.get("Vlan Max"));
        this.vlan_min = (Integer) listRuleTypeObj.getOrDefault("vlan_min", listRuleTypeObj.get("Vlan Min"));
    }

    public Map<String, Object> toMap(Map<String, Object> originalRuleCfg) {
        Map<String, Object> resultMap = new HashMap<>();


        if (originalRuleCfg.containsKey("Destination Ip")) {
            resultMap.put("dip", originalRuleCfg.get("Destination Ip"));
        }
        if (originalRuleCfg.containsKey("Destination Ip Mask")) {
            resultMap.put("dip_mask", originalRuleCfg.get("Destination Ip Mask"));
        }
        if (originalRuleCfg.containsKey("Destination Port Min")) {
            resultMap.put("dport_min", originalRuleCfg.get("Destination Port Min"));
        }
        if (originalRuleCfg.containsKey("Destination Port Max")) {
            resultMap.put("dport_max", originalRuleCfg.get("Destination Port Max"));
        }
        if (originalRuleCfg.containsKey("Proto Min")) {
            resultMap.put("proto_min", originalRuleCfg.get("Proto Min"));
        }
        if (originalRuleCfg.containsKey("Proto Max")) {
            resultMap.put("proto_max", originalRuleCfg.get("Proto Max"));
        }
        if (originalRuleCfg.containsKey("Source Ip")) {
            resultMap.put("sip", originalRuleCfg.get("Source Ip"));
        }
        if (originalRuleCfg.containsKey("Source Ip Mask")) {
            resultMap.put("sip_mask", originalRuleCfg.get("Source Ip Mask"));
        }
        if (originalRuleCfg.containsKey("Source Port Min")) {
            resultMap.put("sport_min", originalRuleCfg.get("Source Port Min"));
        }
        if (originalRuleCfg.containsKey("Source Port Max")) {
            resultMap.put("sport_max", originalRuleCfg.get("Source Port Max"));
        }
        if (originalRuleCfg.containsKey("Vlan Min")) {
            resultMap.put("vlan_min", originalRuleCfg.get("Vlan Min"));
        }
        if (originalRuleCfg.containsKey("Vlan Max")) {
            resultMap.put("vlan_max", originalRuleCfg.get("Vlan Max"));
        }
        return resultMap;
    }
}
