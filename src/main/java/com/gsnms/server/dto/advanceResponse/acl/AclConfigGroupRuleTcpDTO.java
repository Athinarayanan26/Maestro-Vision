package com.gsnms.server.dto.advanceResponse.acl;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.Map;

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
}
