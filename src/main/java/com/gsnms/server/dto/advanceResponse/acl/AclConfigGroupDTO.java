package com.gsnms.server.dto.advanceResponse.acl;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.Map;

public class AclConfigGroupDTO {

    @JsonProperty(value = "Rule Id")
    private Object rule_id;

    @JsonProperty(value = "Priority")
    private Object priority;

    @JsonProperty(value = "Match Mode")
    private String match_mode;

    public AclConfigGroupDTO(Map<String, Object> listObj) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.match_mode = listObj.containsKey("match_mode") ?advanceCommonUtils.convertToString(listObj.get("match_mode")) : "";
        this.priority = listObj.getOrDefault("priority", "");

        Map<String, Object> listRuleObj = (Map<String, Object>) listObj.get("group_id");
        this.rule_id = new AclConfigGroupRuleDTO(listRuleObj);
    }
}
