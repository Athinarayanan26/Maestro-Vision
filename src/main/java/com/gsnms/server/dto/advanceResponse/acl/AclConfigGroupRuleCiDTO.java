package com.gsnms.server.dto.advanceResponse.acl;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.HashMap;
import java.util.Map;

public class AclConfigGroupRuleCiDTO {
    @JsonProperty(value = "Ci")
    private Object ci;

    public AclConfigGroupRuleCiDTO(Map<String, Object> ciObj) {
        this.ci = ciObj.getOrDefault("ci", "");
    }

    public Map<String, Object> toMap(Map<String, Object> originalRuleCfg) {
        Map<String, Object> resultMap = new HashMap<>();
        if (originalRuleCfg.containsKey("Ci")) {
            resultMap.put("ci", originalRuleCfg.get("Ci"));
        }
        return resultMap;
    }
}