package com.gsnms.server.dto.advanceResponse.acl;

import com.fasterxml.jackson.annotation.JsonAnySetter;
import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@Data
//@AllArgsConstructor
@NoArgsConstructor
public class AclConfigDTO {

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String isUpdate;

    private Map<String, AclConfigGroupsNoDTO> groups = new HashMap<>();

    public AclConfigDTO(Map<String, Object> sflowMap) {
        for (Map.Entry<String, Object> entry : sflowMap.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            if (value instanceof Map) {
                try {
                    @SuppressWarnings("unchecked")
                    Map<String, Object> dynamicValue = (Map<String, Object>) value;
                    AclConfigGroupsNoDTO interfaceDTO = new AclConfigGroupsNoDTO(dynamicValue);
                    this.groups.put(key, interfaceDTO);
                } catch (ClassCastException e) {
                    System.err.println("Failed to cast value to Map<String, Object> for key: " + key);
                }
            } else {
                System.err.println("Unexpected value type for key: " + key);
            }
        }
    }

    @JsonAnySetter
    public void setDynamicField(String key, Object value) {
        if (!"deviceId".equals(key) && !"isUpdate".equals(key) && value instanceof Map) {
            @SuppressWarnings("unchecked")
            Map<String, Object> dynamicValue = (Map<String, Object>) value;
//            AclConfigGroupsNoDTO interfaceDTO = new AclConfigGroupsNoDTO(dynamicValue);
            AclConfigGroupsNoDTO interfaceDTO = new AclConfigGroupsNoDTO(dynamicValue, isUpdate);
            this.groups.put(key, interfaceDTO);
        }
    }

}