package com.gsnms.server.dto.advanceResponse.interfaces;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;
import java.util.HashMap;
import java.util.Map;

@Data
//@AllArgsConstructor
@NoArgsConstructor
public class InterfacePhyStatDTO {
    @JsonProperty(value = "Interface Id")
    private Map<String, InterfacePhyStatListDTO> interfaceId = new HashMap<>();

    public InterfacePhyStatDTO(Map<String, Object> interfaceMap) {
        for (Map.Entry<String, Object> entry : interfaceMap.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            if (value instanceof Map) {
                try {
                    @SuppressWarnings("unchecked")
                    Map<String, Object> dynamicValue = (Map<String, Object>) value;

                    InterfacePhyStatListDTO interfaceDTO = new InterfacePhyStatListDTO(dynamicValue);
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

    public InterfacePhyStatDTO(Map<String, Object> interfaceMap, Instant timestamp, String igname) {
        for (Map.Entry<String, Object> entry : interfaceMap.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            if (igname != null) {
                // Only proceed if the name matches
                if (igname.equals(key)) {
                    if (value instanceof Map) {
                        try {
                            @SuppressWarnings("unchecked")
                            Map<String, Object> dynamicValue = (Map<String, Object>) value;

                            InterfacePhyStatListDTO interfaceDTO = new InterfacePhyStatListDTO(dynamicValue, timestamp);
                            this.interfaceId.put(key, interfaceDTO);
                            break;

                        } catch (ClassCastException e) {
                            // Handle the exception or log it if the cast fails
                            System.err.println("Failed to cast value to Map<String, Object> for key: " + key);
                        }
                    } else {
                        // Log or handle the case where value is not a Map
                        System.err.println("Unexpected value type for key: " + key);

                    }
                }
            } else {
                if (value instanceof Map) {
                    try {
                        @SuppressWarnings("unchecked")
                        Map<String, Object> dynamicValue = (Map<String, Object>) value;
                        InterfacePhyStatListDTO interfaceDTO = new InterfacePhyStatListDTO(dynamicValue, timestamp);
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
}
