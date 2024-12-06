package com.gsnms.server.dto.advanceResponse.acl;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.HashMap;
import java.util.Map;
import java.util.function.BiConsumer;

public class AclConfigGroupRuleUrlDTO {
    @JsonProperty(value = "Url")
    private String url;

    @JsonProperty(value = "Host")
    private String host;

    public AclConfigGroupRuleUrlDTO(Map<String, Object> urlObj) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.url = urlObj.containsKey("url") ? advanceCommonUtils.convertToString(urlObj.get("url")) : "";
        this.host = urlObj.containsKey("host") ? advanceCommonUtils.convertToString(urlObj.get("host")) : "";
    }

    public Map<String, Object> toMap(Map<String, Object> originalRuleCfg) {
        Map<String, Object> resultMap = new HashMap<>();

        if (originalRuleCfg.containsKey("Url")) {
            resultMap.put("url", originalRuleCfg.get("Url"));
        }
        if (originalRuleCfg.containsKey("Host")) {
            resultMap.put("host", originalRuleCfg.get("Host"));
        }

        return resultMap;
    }
}
