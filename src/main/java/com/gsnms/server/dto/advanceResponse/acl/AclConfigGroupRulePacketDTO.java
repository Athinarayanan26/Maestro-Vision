package com.gsnms.server.dto.advanceResponse.acl;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@NoArgsConstructor
public class AclConfigGroupRulePacketDTO {

    @JsonProperty(value = "Packet Type")
    private String packet_type;

    public AclConfigGroupRulePacketDTO(Map<String, Object> packetObj) {
        this.packet_type = (String) packetObj.getOrDefault("packet_type", packetObj.get("Packet Type"));
    }
}
