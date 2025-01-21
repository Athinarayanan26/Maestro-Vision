package com.gsnms.server.dto.advanceResponse.interfaces;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

import java.time.Instant;
import java.util.HashMap;
import java.util.Map;

@Data
//@AllArgsConstructor
//@NoArgsConstructor

public class InterfaceStatDTO {
    @JsonProperty(value = "Interface Id") //this is for Dynamic interface name list
    private Map<String, InterfaceStatListDTO> ingressId = new HashMap<>();

    public InterfaceStatDTO(Map<String, Object> dynamicMap) {
        for (Map.Entry<String, Object> entry : dynamicMap.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();

            if (value instanceof Map) {
                try {
                    @SuppressWarnings("unchecked")
                    Map<String, Object> dynamicValue = (Map<String, Object>) value;

                    InterfaceStatListDTO interfaceDTO = new InterfaceStatListDTO(dynamicValue);
                    this.ingressId.put(key, interfaceDTO);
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

    public InterfaceStatDTO(Map<String, Object> dynamicMap, Instant timestamp, String igname) {
        for (Map.Entry<String, Object> entry : dynamicMap.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            if (igname != null) {
                // Only proceed if the name matches
                if (igname.equals(key)) {
                    if (value instanceof Map) {
                        try {
                            @SuppressWarnings("unchecked")
                            Map<String, Object> dynamicValue = (Map<String, Object>) value;

                            InterfaceStatListDTO interfaceDTO = new InterfaceStatListDTO(dynamicValue, timestamp);
                            this.ingressId.put(key, interfaceDTO);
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
                        InterfaceStatListDTO interfaceDTO = new InterfaceStatListDTO(dynamicValue, timestamp);
                        this.ingressId.put(key, interfaceDTO);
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
