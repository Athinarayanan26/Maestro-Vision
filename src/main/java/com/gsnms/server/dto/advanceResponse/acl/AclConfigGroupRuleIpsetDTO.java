package com.gsnms.server.dto.advanceResponse.acl;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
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
        System.out.print("====listRuleTypeObj======"+listRuleTypeObj);
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();

        this.sip = advanceCommonUtils.convertToString(listRuleTypeObj.getOrDefault("sip", listRuleTypeObj.getOrDefault("sip", "")));
        this.dip = advanceCommonUtils.convertToString(listRuleTypeObj.getOrDefault("dip", listRuleTypeObj.getOrDefault("dip", "")));
        this.sport = advanceCommonUtils.convertToInt(listRuleTypeObj.getOrDefault("sport", listRuleTypeObj.getOrDefault("sport", 0)));
        this.dport = advanceCommonUtils.convertToInt(listRuleTypeObj.getOrDefault("dport", listRuleTypeObj.getOrDefault("dport", 0)));
        this.proto = advanceCommonUtils.convertToInt(listRuleTypeObj.getOrDefault("proto", listRuleTypeObj.getOrDefault("proto", 0)));



    }

//    public Map<String, Object> toMap(Map<String, Object> originalRuleCfg) {
//        Map<String, Object> resultMap = new HashMap<>();
//        System.out.println("=======================sip,dip etc=============="+originalRuleCfg);
//        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
//
//        // Convert the fields back to a map
//        resultMap.put("sip", this.sip != null ? this.sip : "");
//        resultMap.put("dip", this.dip != null ? this.dip : "");
//        resultMap.put("sport", advanceCommonUtils.convertToString(this.sport));
//        resultMap.put("dport", advanceCommonUtils.convertToString(this.dport));
//        resultMap.put("proto", advanceCommonUtils.convertToString(this.proto));
//
//        return resultMap;
//    }


    public Map<String, Object> toMap(Map<String, Object> originalRuleCfg) {
        Map<String, Object> resultMap = new HashMap<>();
        System.out.println("=======================sip,dip etc=============="+originalRuleCfg);

        // Use originalRuleCfg values if they exist; otherwise, use current object's fields
        resultMap.put("sip", originalRuleCfg.containsKey("Sip") ? originalRuleCfg.get("Sip") : (this.sip != null ? this.sip : ""));
        resultMap.put("dip", originalRuleCfg.containsKey("Dip") ? originalRuleCfg.get("Dip") : (this.dip != null ? this.dip : ""));
        resultMap.put("sport", originalRuleCfg.containsKey("Sport") ? originalRuleCfg.get("Sport") : this.sport);
        resultMap.put("dport", originalRuleCfg.containsKey("Dport") ? originalRuleCfg.get("Dport") : this.dport);
        resultMap.put("proto", originalRuleCfg.containsKey("Proto") ? originalRuleCfg.get("Proto") : this.proto);



        // Use ternary operators to check for null values
//        resultMap.put("sport", this.sport != null ? String.valueOf(this.sport) : "0");
//        resultMap.put("dport", this.dport != null ? String.valueOf(this.dport) : "0");
//        resultMap.put("proto", this.proto != null ? String.valueOf(this.proto) : "0");

        return resultMap;
    }



}
