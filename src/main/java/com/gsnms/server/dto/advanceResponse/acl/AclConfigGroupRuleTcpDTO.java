package com.gsnms.server.dto.advanceResponse.acl;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.HashMap;
import java.util.Map;
import java.util.function.BiConsumer;


public class AclConfigGroupRuleTcpDTO {
    @JsonProperty(value = "Flags")
    private Object flags;

    @JsonProperty(value = "Payload Length")
    private Object payload_len;


    @JsonProperty(value = "Any Length Enable")
    private Object any_len_enable;


    public AclConfigGroupRuleTcpDTO(Map<String, Object> tcpObj) {
        this.flags = tcpObj.getOrDefault("flags", "");
        this.payload_len = tcpObj.getOrDefault("payload_len", 0);
        this.any_len_enable = tcpObj.getOrDefault("any_len_enable", 0);

    }

    public Map<String, Object> toMap(Map<String, Object> originalRuleCfg) {
        Map<String, Object> resultMap = new HashMap<>();

        if (originalRuleCfg.containsKey("Flags")) {
            resultMap.put("flags", originalRuleCfg.get("Flags"));
        }
        if (originalRuleCfg.containsKey("Payload Length")) {
            resultMap.put("payload_len", originalRuleCfg.get("Payload Length"));
        }
        if (originalRuleCfg.containsKey("Any Length Enable")) {
            resultMap.put("any_len_enable", originalRuleCfg.get("Any Length Enable"));
        }
        return resultMap;
    }
}
