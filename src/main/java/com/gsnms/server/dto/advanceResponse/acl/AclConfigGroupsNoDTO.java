

package com.gsnms.server.dto.advanceResponse.acl;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Data
//@AllArgsConstructor
@NoArgsConstructor
public class AclConfigGroupsNoDTO {

    @JsonProperty(value = "Rules")
    private Map<String, AclConfigGroupRuleDTO> rules = new HashMap<>();

    @JsonProperty(value = "RuleList")
    private Map<String, Object> ruleList = new HashMap<>();


    public AclConfigGroupsNoDTO(Map<String, Object> sflowMap) {

        for (Map.Entry<String, Object> entry : sflowMap.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            if (value instanceof Map) {
                try {
                    @SuppressWarnings("unchecked")
                    Map<String, Object> dynamicValue = (Map<String, Object>) value;

                    // Skip for RuleList
                    if (dynamicValue.isEmpty()) {
                        this.ruleList.put(key, Collections.emptyMap());
                        continue;
                    }
                    AclConfigGroupRuleDTO interfaceDTO = new AclConfigGroupRuleDTO(dynamicValue);
                    this.rules.put(key, interfaceDTO);
                } catch (ClassCastException e) {
                    System.err.println("Failed to cast value to Map<String, Object> for key: " + key);
                }
            } else if (value instanceof String) {
                this.ruleList.put(key, Collections.emptyMap());
            } else {
                System.err.println("Unexpected value type for key: " + key + value.getClass().getName());
            }
        }
    }

}
