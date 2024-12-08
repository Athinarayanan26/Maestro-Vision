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

    public AclConfigGroupRuleTcpDTO(Map<String, Object> tcpObj) {
        this.flags = tcpObj.getOrDefault("flags", "");
        this.payload_len = tcpObj.getOrDefault("payload_len", 0);

    }

    public Map<String, Object> toMap(Map<String, Object> originalRuleCfg) {
        Map<String, Object> resultMap = new HashMap<>();

        if (originalRuleCfg.containsKey("Flags")) {
            resultMap.put("flags", originalRuleCfg.get("Flags"));
        }
        if (originalRuleCfg.containsKey("Payload Length")) {
            resultMap.put("payload_len", originalRuleCfg.get("Payload Length"));
        }
        return resultMap;
    }
}
