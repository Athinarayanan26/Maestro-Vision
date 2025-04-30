package com.gsnms.server.dto.advanceResponse.acl;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.HashMap;
import java.util.Map;

public class AclConfigGroupRuleMsisdnDTO {
    @JsonProperty(value = "Msisdn")
    private Object msisdn;

    public AclConfigGroupRuleMsisdnDTO(Map<String, Object> msisdnObj) {
        this.msisdn = msisdnObj.getOrDefault("msisdn", "");
    }

    public Map<String, Object> toMap(Map<String, Object> originalRuleCfg) {
        Map<String, Object> resultMap = new HashMap<>();
        if (originalRuleCfg.containsKey("Msisdn")) {
            resultMap.put("msisdn", originalRuleCfg.get("Msisdn"));
        }
        return resultMap;
    }
}