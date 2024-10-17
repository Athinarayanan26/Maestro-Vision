package com.gsnms.server.dto.advanceResponse.acl;//package com.gsnms.server.dto.advanceResponse.acl;



import com.fasterxml.jackson.annotation.JsonAnyGetter;
import com.fasterxml.jackson.annotation.JsonAnySetter;
import com.gsnms.server.dto.advanceResponse.acl.AclConfigRuleMapListDTO;

import com.fasterxml.jackson.annotation.JsonAnySetter;
import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonAnyGetter;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@Data
@NoArgsConstructor

public class AclConfigRuleMapDTO {

//    private String deviceId;
//
//    private Boolean isUpdate;

        @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;  // Stores the device ID

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;  // Tracks if this is an update action
    private Map<String, AclConfigRuleMapListDTO> aclGroups = new HashMap<>();

    public AclConfigRuleMapDTO(Map<String, Object> aclMap) {
//        this.deviceId = (String) aclMap.get("deviceid");
//        this.isUpdate = (Boolean) aclMap.get("isUpdate");

        for (Map.Entry<String, Object> entry : aclMap.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            if (value instanceof Map) {
                @SuppressWarnings("unchecked")
                Map<String, Object> dynamicValue = (Map<String, Object>) value;
                this.aclGroups.put(key, new AclConfigRuleMapListDTO(dynamicValue));
            }
        }
    }

    @JsonAnySetter
    public void setDynamicField(String key, Object value) {
        if (!"deviceId".equals(key) && !"isUpdate".equals(key) && value instanceof Map) {
            @SuppressWarnings("unchecked")
            Map<String, Object> dynamicValue = (Map<String, Object>) value;
            if (aclGroups.containsKey(key)) {
                aclGroups.get(key).updateAclConfigRuleMap(dynamicValue);
            } else {
                aclGroups.put(key, new AclConfigRuleMapListDTO(dynamicValue));
            }
        }
    }

    @JsonAnyGetter
    public Map<String, AclConfigRuleMapListDTO> getAclGroups() {
        return aclGroups;
    }
}
