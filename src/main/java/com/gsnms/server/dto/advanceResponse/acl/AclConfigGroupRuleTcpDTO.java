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

        if (flags instanceof String) {
            String mode = (String) flags;
            if (isValidFlag(mode)) {
                this.flags = mode;
            } else {
                this.flags = ""; // or any other default value
            }
        } else {
            this.flags = ""; // Default value if not a string or invalid
        }

        this.payload_len = tcpObj.getOrDefault("payload_len", "");

    }


    private boolean isValidFlag(String mode) {
        return "fin".equals(mode) || "syn".equals(mode) || "rst".equals(mode) || "psh".equals(mode) || "ack".equals(mode) || "urg".equals(mode) || "ecn".equals(mode) || "cwr".equals(mode) || "nonce".equals(mode);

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
        System.out.println("Combined Regex: originalRuleCfg.containsKey('Combined Regex') = " + originalRuleCfg.containsKey("Combined Regex") + ", this.combined_regex = " + this.flags);
        safePut.accept("flags", originalRuleCfg.containsKey("Flags") ? originalRuleCfg.get("Flags") : this.flags);

        System.out.println("Combined Regex: originalRuleCfg.containsKey('Combined Regex') = " + originalRuleCfg.containsKey("Combined Regex") + ", this.combined_regex = " + this.payload_len);
        safePut.accept("payload_len", originalRuleCfg.containsKey("Payload Length") ? originalRuleCfg.get("Payload Length") : this.payload_len);
        return resultMap;
    }
}
