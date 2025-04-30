package com.gsnms.server.dto.advanceResponse.acl;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.HashMap;
import java.util.Map;

public class AclConfigGroupRuleImsiDTO {
    @JsonProperty(value = "Imsi")
    private Object imsi;

    @JsonProperty(value = "Imsi Prefix")
    private Object imsiPrefix;

    @JsonProperty(value = "Imsi Suffix")
    private Object imsiSuffix;

    public AclConfigGroupRuleImsiDTO(Map<String, Object> imsiObj) {
        this.imsi = imsiObj.getOrDefault("imsi", "");
        this.imsiPrefix = imsiObj.getOrDefault("imsi_prefix", "");
        this.imsiSuffix = imsiObj.getOrDefault("imsi_suffix", "");
    }

    public Map<String, Object> toMap(Map<String, Object> originalRuleCfg) {
        Map<String, Object> resultMap = new HashMap<>();
        if (originalRuleCfg.containsKey("Imsi")) {
            resultMap.put("imsi", originalRuleCfg.get("Imsi"));
        }
        if (originalRuleCfg.containsKey("Imsi Prefix")) {
            resultMap.put("imsi_prefix", originalRuleCfg.get("Imsi Prefix"));
        }
        if (originalRuleCfg.containsKey("Imsi Suffix")) {
            resultMap.put("imsi_suffix", originalRuleCfg.get("Imsi Suffix"));
        }
        return resultMap;
    }
}

