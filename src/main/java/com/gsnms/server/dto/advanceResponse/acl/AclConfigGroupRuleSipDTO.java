package com.gsnms.server.dto.advanceResponse.acl;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.HashMap;
import java.util.Map;

public class AclConfigGroupRuleSipDTO {
    @JsonProperty(value = "From User")
    private Object fromUser;

    @JsonProperty(value = "To User")
    private Object toUser;

    @JsonProperty(value = "From Prefix")
    private Object fromPrefix;

    @JsonProperty(value = "To Prefix")
    private Object toPrefix;

    @JsonProperty(value = "From User Range")
    private Object fromUserRange;

    @JsonProperty(value = "To User Range")
    private Object toUserRange;

    public AclConfigGroupRuleSipDTO(Map<String, Object> sipObj) {
        this.fromUser = sipObj.getOrDefault("from_user", "");
        this.toUser = sipObj.getOrDefault("to_user", "");
        this.fromPrefix = sipObj.getOrDefault("from_prefix", "");
        this.toPrefix = sipObj.getOrDefault("to_prefix", "");
        this.fromUserRange = sipObj.getOrDefault("from_user_range", "");
        this.toUserRange = sipObj.getOrDefault("to_user_range", "");
    }

    public Map<String, Object> toMap(Map<String, Object> originalRuleCfg) {
        Map<String, Object> resultMap = new HashMap<>();
        if (originalRuleCfg.containsKey("From User")) {
            resultMap.put("from_user", originalRuleCfg.get("From User"));
        }
        if (originalRuleCfg.containsKey("To User")) {
            resultMap.put("to_user", originalRuleCfg.get("To User"));
        }
        if (originalRuleCfg.containsKey("From Prefix")) {
            resultMap.put("from_prefix", originalRuleCfg.get("From Prefix"));
        }
        if (originalRuleCfg.containsKey("To Prefix")) {
            resultMap.put("to_prefix", originalRuleCfg.get("To Prefix"));
        }
        if (originalRuleCfg.containsKey("From User Range")) {
            resultMap.put("from_user_range", originalRuleCfg.get("From User Range"));
        }
        if (originalRuleCfg.containsKey("To User Range")) {
            resultMap.put("to_user_range", originalRuleCfg.get("To User Range"));
        }
        return resultMap;
    }
}