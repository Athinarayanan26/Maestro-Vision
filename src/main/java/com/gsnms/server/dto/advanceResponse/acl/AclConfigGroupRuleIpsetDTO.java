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
    @JsonProperty(value = "Source Ip")
    private String sip;

    @JsonProperty(value = "Destination Ip")
    private String dip;

    @JsonProperty(value = "Source Port")
    private int sport;

    @JsonProperty(value = "Destination Port")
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


    public Map<String, Object> toMap(Map<String, Object> originalRuleCfg) {
        Map<String, Object> resultMap = new HashMap<>();

        if (originalRuleCfg.containsKey("Source Ip")) {
            resultMap.put("sip", originalRuleCfg.get("Source Ip"));
        }
        if (originalRuleCfg.containsKey("Destination Ip") ) {
            resultMap.put("dip", originalRuleCfg.get("Destination Ip"));
        }
        if (originalRuleCfg.containsKey("Source Port") ) {
            resultMap.put("sport", originalRuleCfg.get("Source Port"));
        }
        if (originalRuleCfg.containsKey("Destination Port")) {
            resultMap.put("dport", originalRuleCfg.get("Destination Port"));
        }
        if (originalRuleCfg.containsKey("Proto")) {
            resultMap.put("proto", originalRuleCfg.get("Proto"));
        }
        return resultMap;
    }
}
