package com.gsnms.server.dto.advanceResponse.acl;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.HashMap;
import java.util.Map;

public class AclConfigGroupRuleImeiDTO {

    @JsonProperty(value = "Imei")
    private Object imei;

    public AclConfigGroupRuleImeiDTO(Map<String, Object> imeiObj) {
        this.imei = imeiObj.getOrDefault("imei", "");
    }

    public Map<String, Object> toMap(Map<String, Object> originalRuleCfg) {
        Map<String, Object> resultMap = new HashMap<>();

        if (originalRuleCfg.containsKey("Imei")) {
            resultMap.put("imei", originalRuleCfg.get("Imei"));
        }
        return resultMap;
    }
}
