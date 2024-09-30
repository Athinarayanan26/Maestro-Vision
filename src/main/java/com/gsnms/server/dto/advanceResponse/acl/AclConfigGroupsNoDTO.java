package com.gsnms.server.dto.advanceResponse.acl;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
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
//                try {
//                   @SuppressWarnings("unchecked")
                if(value!=null) {
                    Map<String, Object> dynamicValue = (Map<String, Object>) value;

                    AclConfigGroupRuleDTO interfaceDTO = new AclConfigGroupRuleDTO(dynamicValue);
                    this.rules.put(key, interfaceDTO);
                }
                else {
                    System.out.println("the  value of the key is empty");
                }
//                } catch (ClassCastException e) {
//                    // Handle the exception or log it if the cast fails
//                    System.err.println("Failed to cast value to Map<String, Object> for key: " + key);
//                }
            } else {
                // Log or handle the case where value is not a Map
                System.err.println("Unexpected value type for key: " + key);

            }

        }
    }


}
