package com.gsnms.server.dto.advanceResponse.acl;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;
import java.util.function.BiConsumer;

@Data
@NoArgsConstructor
public class AclConfigGroupRulePacketDTO {

    @JsonProperty(value = "Packet Type")
    private String packet_type;

    public AclConfigGroupRulePacketDTO(Map<String, Object> packetObj) {
        this.packet_type = (String) packetObj.getOrDefault("packet_type", packetObj.get("Packet Type"));
    }

    public Map<String, Object> toMap(Map<String, Object> originalRuleCfg) {
        Map<String, Object> resultMap = new HashMap<>();

        if (originalRuleCfg.containsKey("Packet Type")) {
            resultMap.put("packet_type", originalRuleCfg.get("Packet Type"));
        }
        return resultMap;
    }
}
