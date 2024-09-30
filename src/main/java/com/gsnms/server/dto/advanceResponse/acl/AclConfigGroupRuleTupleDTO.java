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
//        this.sip = listRuleTypeObj.containsKey("sip") ?advanceCommonUtils.convertToString(listRuleTypeObj.get("sip")) : "";
//        this.sip_mask = listRuleTypeObj.containsKey("sip_mask")
//                ? convertToInt(listRuleTypeObj.get("sip_mask"))
//                : null;
//        this.dip = listRuleTypeObj.getOrDefault("dip", "");
//        this.dip_mask = listRuleTypeObj.getOrDefault("dip_mask", "");
//        this.proto_min = listRuleTypeObj.getOrDefault("proto_min", "");
//        this.proto_max = listRuleTypeObj.getOrDefault("proto_max", "");
//        this.sport_min = listRuleTypeObj.getOrDefault("sport_min", "");
//        this.sport_max = listRuleTypeObj.getOrDefault("sport_max", "");
//        this.dport_min = listRuleTypeObj.getOrDefault("dport_min", "");
//        this.dport_max = listRuleTypeObj.containsKey("dport_max") ?advanceCommonUtils.convertToString(listRuleTypeObj.get("dport_max")) : "";
//        this.vlan_min = listRuleTypeObj.getOrDefault("vlan_min", "");
//        this.vlan_max = listRuleTypeObj.getOrDefault("vlan_max", "");
//        this.sip = listRuleTypeObj.containsKey("sip") ?advanceCommonUtils.convertToString(listRuleTypeObj.get("sip")) : "";
//        this.sip_mask = listRuleTypeObj.containsKey("sip_mask")
//                ? convertToInt(listRuleTypeObj.get("sip_mask"))
//                : null;
//        this.dip = listRuleTypeObj.containsKey("dip") ?advanceCommonUtils.convertToString(listRuleTypeObj.get("dip")) : "";
//
//        this.dip_mask = listRuleTypeObj.containsKey("dip_mask")
//                ? convertToInt(listRuleTypeObj.get("dip_mask"))
//                : null;
//        this.proto_min = listRuleTypeObj.containsKey("proto_min")
//                ? advanceCommonUtils.convertToInt(listRuleTypeObj.get("proto_min"))
//                : null;
//        this.proto_max = listRuleTypeObj.containsKey("proto_max")
//                ? convertToInt(listRuleTypeObj.get("proto_max"))
//                : null;
//        this.sport_min = listRuleTypeObj.containsKey("sport_min")
//                ? convertToInt(listRuleTypeObj.get("sport_min"))
//                : null;
//        this.sport_max = listRuleTypeObj.containsKey("sport_max")
//                ? convertToInt(listRuleTypeObj.get("sport_max"))
//                : null;
//        this.dport_min = listRuleTypeObj.containsKey("dport_min")
//                ? convertToInt(listRuleTypeObj.get("dport_min"))
//                : null;
//        this.dport_max =listRuleTypeObj.containsKey("dport_max")
//                ? convertToInt(listRuleTypeObj.get("dport_max"))
//                : null;
//        this.vlan_min = listRuleTypeObj.containsKey("vlan_min")
//                ? convertToInt(listRuleTypeObj.get("vlan_min"))
//                : null;
//        this.vlan_max = listRuleTypeObj.containsKey("vlan_max")
//                ? convertToInt(listRuleTypeObj.get("vlan_max"))
//                : null;

        this.dip = (String) listRuleTypeObj.get("dip");
        this.dip_mask = (Integer) listRuleTypeObj.get("dip_mask");
        this.dport_max = (Integer) listRuleTypeObj.get("dport_max");
        this.dport_min = (Integer) listRuleTypeObj.get("dport_min");
        this.proto_max = (Integer) listRuleTypeObj.get("proto_max");
        this.proto_min = (Integer) listRuleTypeObj.get("proto_min");
        this.sip = (String) listRuleTypeObj.get("sip");
        this.sip_mask = (Integer) listRuleTypeObj.get("sip_mask");
        this.sport_max = (Integer) listRuleTypeObj.get("sport_max");
        this.sport_min = (Integer) listRuleTypeObj.get("sport_min");
        this.vlan_max = (Integer) listRuleTypeObj.get("vlan_max");
        this.vlan_min = (Integer) listRuleTypeObj.get("vlan_min");

    }

    private Integer convertToInt(Object value) {
        if (value instanceof String) {
            try {
                return Integer.parseInt((String) value);
            } catch (NumberFormatException e) {
                System.err.println("Error converting to Integer: " + value);
                return null;
            }
        } else if (value instanceof Integer) {
            return (Integer) value;
        }
        return null;
    }

}
