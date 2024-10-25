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
        BiConsumer<String, Object> safePut = (key, value) -> {
            System.out.println("Putting key: " + key + ", value: " + value);
            if (value != null) {
                resultMap.put(key, value);
            } else {
                System.out.println("Null value for key: " + key);
            }
        };

        // Combined Regex field
        System.out.println("Combined Regex: originalRuleCfg.containsKey('Combined Regex') = " + originalRuleCfg.containsKey("Combined Regex") + ", this.combined_regex = " + this.packet_type);
        safePut.accept("packet_type", originalRuleCfg.containsKey("Packet Type") ? originalRuleCfg.get("Packet Type") : this.packet_type);
        return resultMap;
    }
}
