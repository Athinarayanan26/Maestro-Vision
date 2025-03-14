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

        if (originalRuleCfg.containsKey("Imsi")) {
            resultMap.put("imsi", originalRuleCfg.get("Imsi"));
        }

        return resultMap;
    }
}
