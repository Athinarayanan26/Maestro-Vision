package com.gsnms.server.dto.advanceResponse.snmp;

import com.fasterxml.jackson.annotation.JsonAnyGetter;
import com.fasterxml.jackson.annotation.JsonAnySetter;
import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;
@Data
@AllArgsConstructor

//@JsonInclude(JsonInclude.Include.NON_NULL) // Exclude null fields from the output
public class SnmpCommunityDTO {
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;
    private Map<String, SnmpCommunityListDTO> community;

    public SnmpCommunityDTO() {
        // Default constructor needed for deserialization
    }

    public SnmpCommunityDTO(Map<String, Object> informsMap) {
        for (Map.Entry<String, Object> entry : informsMap.entrySet()) {
            this.community.put(entry.getKey(), new SnmpCommunityListDTO((Map<String, Object>) entry.getValue()));
        }
    }

    @JsonAnyGetter
    public Map<String, SnmpCommunityListDTO> getCommunity() {
        return community;
    }

    @JsonAnySetter
    public void setCommunity(Map<String, SnmpCommunityListDTO> community) {
        this.community = community;
    }

    public Map<String, Object> toPutMap() {

        Map<String, Object> map = new HashMap<>();
        for (Map.Entry<String, SnmpCommunityListDTO> entry : community.entrySet()) {
            String key = entry.getKey();
            SnmpCommunityListDTO interfaceDTO = entry.getValue();
            map.put(key, interfaceDTO != null ? interfaceDTO.toMap() : null);
        }
        return map;
    }
}


