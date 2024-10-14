package com.gsnms.server.dto.advanceResponse.acl;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
//@AllArgsConstructor
@NoArgsConstructor

@JsonInclude(JsonInclude.Include.NON_NULL)
public class AclConfigGroupRuleIpsetDTO {
    @JsonProperty(value = "Sip")
    private String sip;

    @JsonProperty(value = "Dip")
    private String dip;

    @JsonProperty(value = "Sport")
    private int sport;

    @JsonProperty(value = "Dport")
    private int dport;

    @JsonProperty(value = "Proto")
    private int proto;

    public AclConfigGroupRuleIpsetDTO(Map<String, Object> listRuleTypeObj) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
//        this.sip = listRuleTypeObj.containsKey("sip") ?advanceCommonUtils.convertToString(listRuleTypeObj.get("sip")) : "";
//        this.dip = listRuleTypeObj.containsKey("dip") ?advanceCommonUtils.convertToString(listRuleTypeObj.get("dip")) : "";
//        this.sport = listRuleTypeObj.containsKey("sport")
//                ? advanceCommonUtils.convertToInt(listRuleTypeObj.get("sport"))
//                : null;
//        this.dport = listRuleTypeObj.containsKey("dport")
//                ? advanceCommonUtils.convertToInt(listRuleTypeObj.get("dport"))
//                : null;
//        this.proto = listRuleTypeObj.containsKey("proto")
//                ? advanceCommonUtils.convertToInt(listRuleTypeObj.get("proto"))
//                : null;

        this.sip = advanceCommonUtils.convertToString(listRuleTypeObj.getOrDefault("sip", listRuleTypeObj.getOrDefault("Sip", "")));
        this.dip = advanceCommonUtils.convertToString(listRuleTypeObj.getOrDefault("dip", listRuleTypeObj.getOrDefault("Dip", "")));
        this.sport = advanceCommonUtils.convertToInt(listRuleTypeObj.getOrDefault("sport", listRuleTypeObj.getOrDefault("Sport", 0)));
        this.dport = advanceCommonUtils.convertToInt(listRuleTypeObj.getOrDefault("dport", listRuleTypeObj.getOrDefault("Dport", 0)));
        this.proto = advanceCommonUtils.convertToInt(listRuleTypeObj.getOrDefault("proto", listRuleTypeObj.getOrDefault("Proto", 0)));

//        Object dportValue = listRuleTypeObj.getOrDefault("dport", listRuleTypeObj.get("Dport"));
//
//// Check if dportValue is null or an empty string before converting to an Integer
//        if (dportValue != null && !dportValue.toString().trim().isEmpty()) {
//            this.dport = advanceCommonUtils.convertToInt(dportValue);
//        }

//        if (listRuleTypeObj.containsKey("sip") || listRuleTypeObj.containsKey("Sip")) {
//            this.sip = advanceCommonUtils.convertToString(listRuleTypeObj.getOrDefault("sip", listRuleTypeObj.get("Sip")));
//        }
//
//
//        if (listRuleTypeObj.containsKey("dip") || listRuleTypeObj.containsKey("Dip")) {
//            this.dip = advanceCommonUtils.convertToString(listRuleTypeObj.getOrDefault("dip", listRuleTypeObj.get("Dip")));
//        }
//
//
//        if (listRuleTypeObj.containsKey("sport") || listRuleTypeObj.containsKey("Sport")) {
//            this.sport = advanceCommonUtils.convertToInt(listRuleTypeObj.getOrDefault("sport", listRuleTypeObj.get("Sport")));
//        }
//
//        if (listRuleTypeObj.containsKey("dport") || listRuleTypeObj.containsKey("Dport")) {
//            this.dport = advanceCommonUtils.convertToInt(listRuleTypeObj.getOrDefault("dport", listRuleTypeObj.get("Dport")));
//        }
//        if (listRuleTypeObj.containsKey("proto") || listRuleTypeObj.containsKey("Proto")) {
//            this.proto = advanceCommonUtils.convertToInt(listRuleTypeObj.getOrDefault("proto", listRuleTypeObj.get("Proto")));
//        }

    }

}
