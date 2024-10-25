package com.gsnms.server.dto.advanceResponse.acl;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.HashMap;
import java.util.Map;
import java.util.function.BiConsumer;

public class AclConfigGroupRuleImsiDTO {

    @JsonProperty(value = "Imsi")
    private String imsi;

    public AclConfigGroupRuleImsiDTO(Map<String, Object> imsiObj) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.imsi = imsiObj.containsKey("imsi") ? advanceCommonUtils.convertToString(imsiObj.get("imsi")) : "";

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
        System.out.println("Combined Regex: originalRuleCfg.containsKey('Combined Regex') = " + originalRuleCfg.containsKey("Combined Regex") + ", this.combined_regex = " + this.imsi);
        safePut.accept("imsi", originalRuleCfg.containsKey("Imsi") ? originalRuleCfg.get("Imsi") : this.imsi);
        return resultMap;
    }
}
