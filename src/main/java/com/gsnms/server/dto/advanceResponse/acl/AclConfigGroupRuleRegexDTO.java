package com.gsnms.server.dto.advanceResponse.acl;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.HashMap;
import java.util.Map;
import java.util.function.BiConsumer;

public class AclConfigGroupRuleRegexDTO {
    @JsonProperty(value = "Combined Regex")
    private String combined_regex;

    @JsonProperty(value = "Search Type")
    private String search_type;

    @JsonProperty(value = "Search Area")
    private Object search_area;

    @JsonProperty(value = "Regex")
    private Object regex;

    @JsonProperty(value = "Search Start Type")
    private String search_start_type;

    @JsonProperty(value = "Mask")
    private Object mask;

    @JsonProperty(value = "Flow Match Enable")
    private Object flow_match_enable;


    public AclConfigGroupRuleRegexDTO(Map<String, Object> stringObjectMap) {
        this.regex = stringObjectMap.getOrDefault("regex", "");
        this.search_area = stringObjectMap.getOrDefault("search_area", 0);
        this.mask = stringObjectMap.getOrDefault("mask", 0);
        this.flow_match_enable = stringObjectMap.getOrDefault("flow_match_enable", 0);
        this.combined_regex = stringObjectMap.getOrDefault("combined_regex", "").toString();
        this.search_start_type = stringObjectMap.getOrDefault("search_start_type", "").toString();
        this.search_type = stringObjectMap.getOrDefault("search_type", "").toString();
    }
    public Map<String, Object> toMap(Map<String, Object> originalRuleCfg) {
        Map<String, Object> resultMap = new HashMap<>();

        if (originalRuleCfg.containsKey("Combined Regex")) {
            resultMap.put("combined_regex", originalRuleCfg.get("Combined Regex"));
        }
        if (originalRuleCfg.containsKey("Search Area")) {
            resultMap.put("search_area", originalRuleCfg.get("Search Area"));
        }
        if (originalRuleCfg.containsKey("Regex")) {
            resultMap.put("regex", originalRuleCfg.get("Regex"));
        }
        if (originalRuleCfg.containsKey("Search Type")) {
            resultMap.put("search_type", originalRuleCfg.get("Search Type"));
        }
        if (originalRuleCfg.containsKey("Search Start Type")) {
            resultMap.put("search_start_type", originalRuleCfg.get("Search Start Type"));
        }
        if (originalRuleCfg.containsKey("Mask")) {
            resultMap.put("mask", originalRuleCfg.get("Mask"));
        }
        if (originalRuleCfg.containsKey("Flow Match Enable")) {
            resultMap.put("flow_match_enable", originalRuleCfg.get("Flow Match Enable"));
        }
        return resultMap;
    }

}
