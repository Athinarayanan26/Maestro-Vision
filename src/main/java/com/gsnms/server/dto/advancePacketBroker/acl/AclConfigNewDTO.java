package com.gsnms.server.dto.advancePacketBroker.acl;

import com.fasterxml.jackson.annotation.JsonAnySetter;
import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.databind.MapperFeature;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.Data;

import java.util.HashMap;
import java.util.Map;

@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class AclConfigNewDTO {

    private String deviceId;

    // Map to store dynamic group names like "group_3", "group_4", etc.
    private Map<String, AclConfigNewNoDTO> groups = new HashMap<>();

    // This method will dynamically add group data to the map
    @JsonAnySetter
    public void setDynamicField(String key, Object value) {
        if (value instanceof Map) {
            ObjectMapper objectMapper = new ObjectMapper();
                objectMapper.configure(MapperFeature.USE_ANNOTATIONS, true);
            Map<String, Object> dynamicValue = (Map<String, Object>) value;
            AclConfigNewNoDTO groupDTO = new AclConfigNewNoDTO(dynamicValue);
            this.groups.put(key, groupDTO);
        }
    }
}
