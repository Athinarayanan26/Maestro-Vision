package com.gsnms.server.dto.advanceResponse.acl;

import com.fasterxml.jackson.annotation.JsonAnySetter;
import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonAnyGetter;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@Data
@NoArgsConstructor
public class AclConfigDTO {

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;  // Stores the device ID

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String isUpdate;  // Tracks if this is an update action

    // A map holding dynamic ACL groups
    private Map<String, AclConfigGroupsNoDTO> aclGroups = new HashMap<>(); // Changed variable name

    // Constructor that initializes the DTO from a Map
    public AclConfigDTO(Map<String, Object> aclMap) {
        for (Map.Entry<String, Object> entry : aclMap.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            if (value instanceof Map) {
                try {
                    @SuppressWarnings("unchecked")
                    Map<String, Object> dynamicValue = (Map<String, Object>) value;
                    AclConfigGroupsNoDTO aclConfigGroupsNoDTO = new AclConfigGroupsNoDTO(dynamicValue);
                    this.aclGroups.put(key, aclConfigGroupsNoDTO); // Use new variable name
                } catch (ClassCastException e) {
                    System.err.println("Failed to cast value to Map<String, Object> for key: " + key);
                }
            } else {
                System.err.println("Unexpected value type for key: " + key);
            }
        }
    }

    // Allows setting of dynamic fields
    @JsonAnySetter
    public void setDynamicField(String key, Object value) {
        if (!"deviceId".equals(key) && !"isUpdate".equals(key)) {
            @SuppressWarnings("unchecked")
            Map<String, Object> dynamicValue = (Map<String, Object>) value;
            AclConfigGroupsNoDTO aclConfigGroupsNoDTO = new AclConfigGroupsNoDTO(dynamicValue);
            this.aclGroups.put(key, aclConfigGroupsNoDTO); // Use new variable name
        }
    }

    // This method allows the dynamic fields to be included in the JSON output
//    @JsonAnyGetter
//    public Map<String, AclConfigGroupsNoDTO> getAclGroups() {
//        return aclGroups; // Return aclGroups directly
//    }
}
