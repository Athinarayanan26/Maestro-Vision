package com.gsnms.server.dto.advancePacketBroker.acl;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.databind.MapperFeature;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.Data;

import java.util.HashMap;
import java.util.Map;

@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class AclConfigNewNoDTO {
    private Map<String, AclRuleDTO> rules = new HashMap<>();

    public AclConfigNewNoDTO(Map<String, Object> dynamicValue) {
        for (Map.Entry<String, Object> entry : dynamicValue.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            if (value instanceof Map) {
                ObjectMapper objectMapper = new ObjectMapper();
                objectMapper.configure(MapperFeature.USE_ANNOTATIONS, true);
                Map<String, Object> ruleMap = (Map<String, Object>) value;
                AclRuleDTO ruleDTO = new AclRuleDTO(ruleMap);
                this.rules.put(key, ruleDTO);
            }
        }
    }
}
