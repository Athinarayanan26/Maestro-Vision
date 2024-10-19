

package com.gsnms.server.dto.advanceResponse.acl;

import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@Data
//@AllArgsConstructor
@NoArgsConstructor
public class AclConfigGroupsNoDTO {

    private Map<String, AclConfigGroupRuleDTO> rules = new HashMap<>();
    public AclConfigGroupsNoDTO(Map<String, Object> sflowMap) {
        for (Map.Entry<String, Object> entry : sflowMap.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            if (value instanceof Map) {
                try {
                    @SuppressWarnings("unchecked")
                    Map<String, Object> dynamicValue = (Map<String, Object>) value;
                    AclConfigGroupRuleDTO interfaceDTO = new AclConfigGroupRuleDTO(dynamicValue);
                    this.rules.put(key, interfaceDTO);
                } catch (ClassCastException e) {
                    System.err.println("Failed to cast value to Map<String, Object> for key: " + key);
                }
            } else {
                System.err.println("Unexpected value type for key: " + key);
            }
        }
    }

    public AclConfigGroupsNoDTO(Map<String, Object> dynamicValue, String isUpdate) {
        for (Map.Entry<String, Object> entry : dynamicValue.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            if (value instanceof Map) {
                if (value != null) {
                    Map<String, Object> mapValue = (Map<String, Object>) value;
                    AclConfigGroupRuleDTO interfaceDTO = new AclConfigGroupRuleDTO(mapValue, isUpdate);
                    this.rules.put(key, interfaceDTO);
                } else {
                    System.out.println("the  value of the key is empty");
                }
            } else {
                System.err.println("Unexpected value type for key: " + key);
            }
        }
    }
}
