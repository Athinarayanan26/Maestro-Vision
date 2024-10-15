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

        this.sip = advanceCommonUtils.convertToString(listRuleTypeObj.getOrDefault("sip", listRuleTypeObj.getOrDefault("Sip", "")));
        this.dip = advanceCommonUtils.convertToString(listRuleTypeObj.getOrDefault("dip", listRuleTypeObj.getOrDefault("Dip", "")));
        this.sport = advanceCommonUtils.convertToInt(listRuleTypeObj.getOrDefault("sport", listRuleTypeObj.getOrDefault("Sport", 0)));
        this.dport = advanceCommonUtils.convertToInt(listRuleTypeObj.getOrDefault("dport", listRuleTypeObj.getOrDefault("Dport", 0)));
        this.proto = advanceCommonUtils.convertToInt(listRuleTypeObj.getOrDefault("proto", listRuleTypeObj.getOrDefault("Proto", 0)));

    }

}
