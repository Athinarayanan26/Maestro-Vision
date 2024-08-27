package com.gsnms.server.dto.advanceResponse.acl;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.Map;

public class AclConfigGroupRuleIpsetDTO {
    @JsonProperty(value = "Sip")
    private String sip;

    @JsonProperty(value = "Dip")
    private String dip;

    @JsonProperty(value = "Sport")
    private Object sport;

    @JsonProperty(value = "Dport")
    private Object dport;

    @JsonProperty(value = "Proto")
    private Object proto;
    public AclConfigGroupRuleIpsetDTO(Map<String, Object> listRuleTypeObj) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.sip = listRuleTypeObj.containsKey("sip") ?advanceCommonUtils.convertToString(listRuleTypeObj.get("sip")) : "";
        this.dip = listRuleTypeObj.containsKey("dip") ?advanceCommonUtils.convertToString(listRuleTypeObj.get("dip")) : "";
        this.sport = listRuleTypeObj.getOrDefault("sport", "");
        this.dport = listRuleTypeObj.getOrDefault("dport", "");
        this.proto = listRuleTypeObj.getOrDefault("proto", "");

    }

}
