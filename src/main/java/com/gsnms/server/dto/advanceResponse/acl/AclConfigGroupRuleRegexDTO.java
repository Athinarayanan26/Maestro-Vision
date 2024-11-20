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

    @JsonProperty(value = "Reges")
    private Object regex;

    @JsonProperty(value = "Search Start Type")
    private String search_start_type;

    public AclConfigGroupRuleRegexDTO(Map<String, Object> stringObjectMap) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.regex = stringObjectMap.getOrDefault("regex", "");
        this.search_area = stringObjectMap.getOrDefault("search_area", "");
        this.search_start_type = stringObjectMap.containsKey("search_start_type") ? advanceCommonUtils.convertToString(stringObjectMap.get("search_start_type")) : "";

        if (search_start_type instanceof String) {
            String mode = (String) search_start_type;
            if (isValidStartType(mode)) {
                this.search_start_type = mode;
            } else {
                this.search_start_type = "";
            }
        } else {
            this.search_start_type = "";
        }

        this.search_type = stringObjectMap.containsKey("search_type") ? advanceCommonUtils.convertToString(stringObjectMap.get("search_type")) : "";

        if (search_type instanceof String) {
            String mode = (String) search_type;
            if (isValidType(mode)) {
                this.search_type = mode;
            } else {
                this.search_type = "";
            }
        } else {
            this.search_type = "";
        }
        
       // this.combined_regex = stringObjectMap.containsKey("combined_regex") ? advanceCommonUtils.convertToString(stringObjectMap.get("combined_regex")) : "None";
        this.combined_regex = stringObjectMap.containsKey("combined_regex") &&
                stringObjectMap.get("combined_regex") != null &&
                !stringObjectMap.get("combined_regex").toString().isEmpty()
                ? advanceCommonUtils.convertToString(stringObjectMap.get("combined_regex"))
                : "";


    }

    private boolean isValidStartType(String mode) {
        return "from_l2_load".equals(mode) || "from_l3_load".equals(mode) || "from_l4_load".equals(mode);

    }

    private boolean isValidType(String mode) {
        return "full_packet".equals(mode) || "solid_window".equals(mode) || "float_window".equals(mode);
    }

    public Map<String, Object> toMap(Map<String, Object> originalRuleCfg) {
        Map<String, Object> resultMap = new HashMap<>();
        System.out.println("======originalRuleCfg========" + originalRuleCfg);

        // Utility function for putting values in the map only if they're not null or empty
        BiConsumer<String, Object> safePut = (key, value) -> {
            System.out.println("Putting key: " + key + ", value: " + value);
            if (value != null && !value.toString().isEmpty()) { // Ensure value is non-null and non-empty
                resultMap.put(key, value);
            } else {
                System.out.println("Null or empty value for key: " + key);
            }
        };

        // Combined Regex field
        safePut.accept("combined_regex",
                originalRuleCfg.containsKey("Combined Regex") &&
                        originalRuleCfg.get("Combined Regex") != null &&
                        !originalRuleCfg.get("Combined Regex").toString().isEmpty()
                        ? originalRuleCfg.get("Combined Regex")
                        : (this.combined_regex != null && !this.combined_regex.isEmpty()
                        ? this.combined_regex
                        : null)
        );

        // Search Type field
        System.out.println("Search Type: originalRuleCfg.containsKey('Search Type') = " + originalRuleCfg.containsKey("Search Type") + ", this.search_type = " + this.search_type);
        safePut.accept("search_type", originalRuleCfg.containsKey("Search Type") &&
                originalRuleCfg.get("Search Type") != null &&
                !originalRuleCfg.get("Search Type").toString().isEmpty()
                ? originalRuleCfg.get("Search Type")
                : this.search_type);

        // Search Area field
        System.out.println("Search Area: originalRuleCfg.containsKey('Search Area') = " + originalRuleCfg.containsKey("Search Area") + ", this.search_area = " + this.search_area);
        safePut.accept("search_area", originalRuleCfg.containsKey("Search Area") &&
                originalRuleCfg.get("Search Area") != null &&
                !originalRuleCfg.get("Search Area").toString().isEmpty()
                ? originalRuleCfg.get("Search Area")
                : this.search_area);

        // Regex field
        System.out.println("Regex: originalRuleCfg.containsKey('Reges') = " + originalRuleCfg.containsKey("Reges") + ", this.regex = " + this.regex);
        safePut.accept("regex", originalRuleCfg.containsKey("Reges") &&
                originalRuleCfg.get("Reges") != null &&
                !originalRuleCfg.get("Reges").toString().isEmpty()
                ? originalRuleCfg.get("Reges")
                : this.regex);

        // Search Start Type field
        System.out.println("Search Start Type: originalRuleCfg.containsKey('Search Start Type') = " + originalRuleCfg.containsKey("Search Start Type") + ", this.search_start_type = " + this.search_start_type);
        safePut.accept("search_start_type", originalRuleCfg.containsKey("Search Start Type") &&
                originalRuleCfg.get("Search Start Type") != null &&
                !originalRuleCfg.get("Search Start Type").toString().isEmpty()
                ? originalRuleCfg.get("Search Start Type")
                : this.search_start_type);

        return resultMap;
    }


}
