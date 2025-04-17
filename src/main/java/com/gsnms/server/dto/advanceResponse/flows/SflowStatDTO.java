package com.gsnms.server.dto.advanceResponse.flows;

import com.fasterxml.jackson.annotation.JsonAnyGetter;
import com.fasterxml.jackson.annotation.JsonAnySetter;
import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@Data
@NoArgsConstructor
public class SflowStatDTO {

    @JsonProperty("Interface Id")
    private Map<String, SflowStatListDTO> interfaceId = new HashMap<>();

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    private Map<String, Object> sflowParams = new HashMap<>();

    // Constructor that accepts a map
    public SflowStatDTO(Map<String, Object> sflowMap) {
        for (Map.Entry<String, Object> entry : sflowMap.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            if (value instanceof Map) {
                try {
                    @SuppressWarnings("unchecked")
                    Map<String, Object> dynamicValue = (Map<String, Object>) value;
                    SflowStatListDTO interfaceDTO = new SflowStatListDTO(dynamicValue);
                    this.interfaceId.put(key, interfaceDTO);
                } catch (ClassCastException e) {
                    System.err.println("Failed to cast value to Map<String, Object> for key: " + key);
                }
            } else {
                System.err.println("Unexpected value type for key: " + key);
            }
        }
    }

    // Method to convert the DTO to a map
    public Map<String, Object> toMap() {
        Map<String, Object> map = new HashMap<>();
        Map<String, Object> modifiedSflowParams = new HashMap<>();

        for (Map.Entry<String, Object> entry : sflowParams.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            String[] keyParts = key.split("/");

            if (keyParts.length > 1) {
                String part2 = keyParts[1];
                SflowStatListDTO interfaceDTO = new SflowStatListDTO();
                Map<String, Object> dynamicAttributes = new HashMap<>();
                dynamicAttributes.put(part2, value);
                Map<String, Object> combMap = interfaceDTO.setSimpleValue(dynamicAttributes);
                modifiedSflowParams.putAll(combMap);
            } else {
                modifiedSflowParams.put(key, value);
            }
        }

        map.putAll(modifiedSflowParams);
        return map;
    }

    @JsonAnySetter
    public void setSflowParams(String key, Object value) {
        sflowParams.put(key, value);
    }

    @JsonAnyGetter
    public Map<String, Object> getSflowParams() {
        return sflowParams;
    }
}



