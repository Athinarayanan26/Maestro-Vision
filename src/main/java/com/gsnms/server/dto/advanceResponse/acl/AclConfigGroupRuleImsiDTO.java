package com.gsnms.server.dto.advanceResponse.acl;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.Map;

public class AclConfigGroupRuleImsiDTO {

    @JsonProperty(value = "imsi")
    private String imsi;

    public AclConfigGroupRuleImsiDTO(Map<String, Object> imsiObj) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.imsi = imsiObj.containsKey("imsi") ? advanceCommonUtils.convertToString(imsiObj.get("imsi")) : "";

    }
}
