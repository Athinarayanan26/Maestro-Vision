package com.gsnms.server.dto.advanceResponse.acl;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.Map;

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
                this.search_start_type = ""; // or any other default value
            }
        } else {
            this.search_start_type = ""; // Default value if not a string or invalid
        }

        this.search_type = stringObjectMap.containsKey("search_type") ? advanceCommonUtils.convertToString(stringObjectMap.get("search_type")) : "";

        if (search_type instanceof String) {
            String mode = (String) search_type;
            if (isValidType(mode)) {
                this.search_type = mode;
            } else {
                this.search_type = ""; // or any other default value
            }
        } else {
            this.search_type = ""; // Default value if not a string or invalid
        }
        
        this.combined_regex = stringObjectMap.containsKey("combined_regex") ? advanceCommonUtils.convertToString(stringObjectMap.get("combined_regex")) : "None";

    }

    private boolean isValidStartType(String mode) {
        return "from_l2_load".equals(mode) || "from_l3_load".equals(mode) || "from_l4_load".equals(mode);

    }

    private boolean isValidType(String mode) {
        return "full_packet".equals(mode) || "solid_window".equals(mode) || "float_window".equals(mode);
    }

}
