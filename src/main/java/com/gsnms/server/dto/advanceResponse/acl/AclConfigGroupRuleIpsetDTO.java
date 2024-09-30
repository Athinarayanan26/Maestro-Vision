package com.gsnms.server.dto.advanceResponse.acl;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;
@Data
//@AllArgsConstructor
@NoArgsConstructor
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
        this.sip = listRuleTypeObj.containsKey("sip") ?advanceCommonUtils.convertToString(listRuleTypeObj.get("sip")) : "";
        this.dip = listRuleTypeObj.containsKey("dip") ?advanceCommonUtils.convertToString(listRuleTypeObj.get("dip")) : "";
        this.sport = listRuleTypeObj.containsKey("sport")
                ? advanceCommonUtils.convertToInt(listRuleTypeObj.get("sport"))
                : null;
        this.dport = listRuleTypeObj.containsKey("dport")
                ? advanceCommonUtils.convertToInt(listRuleTypeObj.get("dport"))
                : null;
        this.proto = listRuleTypeObj.containsKey("proto")
                ? advanceCommonUtils.convertToInt(listRuleTypeObj.get("proto"))
                : null;

    }

}
