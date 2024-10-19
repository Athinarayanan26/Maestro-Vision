package com.gsnms.server.dto.advanceResponse.elag;

import com.fasterxml.jackson.annotation.JsonAnyGetter;
import com.fasterxml.jackson.annotation.JsonAnySetter;
import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@Data
//@AllArgsConstructor
@NoArgsConstructor
public class ElagStatDTO {

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    @JsonProperty(value = "Id")
    private Map<String, ElagStatListDTO> interfaceId = new HashMap<>();

    private Map<String, Object> elagParams = new HashMap<>();


    public ElagStatDTO(Map<String, Object> sflowMap) {
        for (Map.Entry<String, Object> entry : sflowMap.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            if (value instanceof Map) {
                try {
                    @SuppressWarnings("unchecked")
                    Map<String, Object> dynamicValue = (Map<String, Object>) value;

                    ElagStatListDTO interfaceDTO = new ElagStatListDTO(dynamicValue);
                    this.interfaceId.put(key, interfaceDTO);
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
    public void setElagParams(String key, Object value) {
        elagParams.put(key, value);
        // Populate interfaceId based on received parameters
        if (value instanceof Map) {
            Map<String, Object> dynamicValue = (Map<String, Object>) value;
            ElagStatListDTO interfaceDTO = new ElagStatListDTO(dynamicValue);
            this.interfaceId.put(key, interfaceDTO);
        }
    }

    @JsonAnyGetter
    public Map<String, Object> getElagParams() {
        return elagParams;
    }

    public Map<String, Object> toMap() {
        Map<String, Object> map = new HashMap<>();
        System.out.println("Converting DTO to Map: " + map);

        Map<String, Object> modifiedElagParams = new HashMap<>();

        for (Map.Entry<String, Object> entry : elagParams.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();

            String[] keyParts = key.split("/");
            if (keyParts.length > 1) {
                String part2 = keyParts[1];

                ElagStatListDTO interfaceDTO = new ElagStatListDTO();
                Map<String, Object> dynamicAttributes = new HashMap<>();
                dynamicAttributes.put(part2, value);

                Map<String, Object> combMap = interfaceDTO.setSimpleValue(dynamicAttributes);
                modifiedElagParams.putAll(combMap);
            } else {
                modifiedElagParams.put(key, value);
            }
        }

        map.putAll(modifiedElagParams);
        System.out.println("====Final map====" + map);
        return map;
    }



}
