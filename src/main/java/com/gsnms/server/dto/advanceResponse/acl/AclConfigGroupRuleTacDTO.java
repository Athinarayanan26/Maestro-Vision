package com.gsnms.server.dto.advanceResponse.acl;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.HashMap;
import java.util.Map;

public class AclConfigGroupRuleTacDTO {
    @JsonProperty(value = "Tac")
    private Object tac;

    public AclConfigGroupRuleTacDTO(Map<String, Object> tacObj) {
        this.tac = tacObj.getOrDefault("tac", "");
    }

    public Map<String, Object> toMap(Map<String, Object> originalRuleCfg) {
        Map<String, Object> resultMap = new HashMap<>();
        if (originalRuleCfg.containsKey("Tac")) {
            resultMap.put("tac", originalRuleCfg.get("Tac"));
        }
        return resultMap;
    }
}