package com.gsnms.server.dto.advanceResponse.interfaces;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.dto.advanceResponse.flows.SflowStatListDTO;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@Data
//@AllArgsConstructor
@NoArgsConstructor
public class InterfacePhyInfoDTO {
    @JsonProperty(value = "Interface Id")
    private Map<String, InterfacePhyInfoListDTO> interfaceId = new HashMap<>();

    public InterfacePhyInfoDTO(Map<String, Object> sflowMap) {
        for (Map.Entry<String, Object> entry : sflowMap.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            if (value instanceof Map) {
                try {
                    @SuppressWarnings("unchecked")
                    Map<String, Object> dynamicValue = (Map<String, Object>) value;

                    InterfacePhyInfoListDTO interfaceDTO = new InterfacePhyInfoListDTO(dynamicValue);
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
}
