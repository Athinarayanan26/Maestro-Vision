package com.gsnms.server.dto.advanceResponse.acl;

import com.fasterxml.jackson.annotation.JsonAnySetter;
import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.MapperFeature;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.gsnms.server.dto.advanceResponse.elag.ElagConfigListDTO;
import com.gsnms.server.dto.advanceResponse.flows.SflowStatListDTO;
import com.gsnms.server.dto.advanceResponse.license.LicenseProductDTO;
import com.gsnms.server.utils.AdvanceCommonUtils;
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
    private Boolean isUpdate;

    //    @JsonProperty(value = "Group")
//    private String group;
//
//    @JsonProperty(value = "Type")
//    private Object type;
//
//    @JsonProperty(value = "Group Id")
//    private Object group_id;
//
//    public AclConfigDTO(Map<String, Object> stringObjectMap) {
//        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
//        this.group = stringObjectMap.containsKey("group") ?advanceCommonUtils.convertToString(stringObjectMap.get("group")) : "all";
//        this.type = stringObjectMap.getOrDefault("type", "None");
//
//        Map<String, Object> listObj = (Map<String, Object>) stringObjectMap.get("group_id");
//        this.group_id = new AclConfigGroupDTO(listObj);
//    }
    @JsonProperty(value = "Groups")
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
                    // Handle the exception or log it if the cast fails
                    System.err.println("Failed to cast value to Map<String, Object> for key: " + key);
                }
            } else {
                // Log or handle the case where value is not a Map
                System.err.println("Unexpected value type for key: " + key);

            }

        }
    }

    @JsonAnySetter
    public void setDynamicField(String key, Object value) {
        // Check if the key is not "deviceId", then treat it as dynamic
        if (!"deviceId".equals(key) && value instanceof Map) {
            @SuppressWarnings("unchecked")
            ObjectMapper objectMapper = new ObjectMapper();
            objectMapper.configure(MapperFeature.USE_ANNOTATIONS, false);
            Map<String, Object> dynamicValue = (Map<String, Object>) value;
            AclConfigGroupsNoDTO interfaceDTO = new AclConfigGroupsNoDTO(dynamicValue);
            this.groups.put(key, interfaceDTO);
        }
    }

}