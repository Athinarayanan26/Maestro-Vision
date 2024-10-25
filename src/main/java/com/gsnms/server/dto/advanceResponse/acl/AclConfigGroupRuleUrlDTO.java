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
        BiConsumer<String, Object> safePut = (key, value) -> {
            System.out.println("Putting key: " + key + ", value: " + value);
            if (value != null) {
                resultMap.put(key, value);
            } else {
                System.out.println("Null value for key: " + key);
            }
        };

        // Combined Regex field
        System.out.println("Combined Regex: originalRuleCfg.containsKey('Combined Regex') = " + originalRuleCfg.containsKey("Combined Regex") + ", this.combined_regex = " + this.url);
        safePut.accept("url", originalRuleCfg.containsKey("Url") ? originalRuleCfg.get("Url") : this.url);

        System.out.println("Combined Regex: originalRuleCfg.containsKey('Combined Regex') = " + originalRuleCfg.containsKey("Combined Regex") + ", this.combined_regex = " + this.host);
        safePut.accept("host", originalRuleCfg.containsKey("Host") ? originalRuleCfg.get("Host") : this.host);
        return resultMap;
    }
}
