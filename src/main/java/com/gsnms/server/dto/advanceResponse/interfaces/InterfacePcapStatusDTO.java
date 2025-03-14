package com.gsnms.server.dto.advanceResponse.interfaces;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.dto.advanceResponse.ingress.IngressConfigListDTO;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor

public class InterfacePcapStatusDTO {

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;


    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    @JsonProperty("Interface Id")
    private Map<String, InterfacePcapStatusListDTO> interfaceId = new HashMap<>();

    public InterfacePcapStatusDTO(Map<String, Object> interfaceMap) {
        for (Map.Entry<String, Object> entry : interfaceMap.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            System.out.println("key===="+key);
            System.out.println("value===="+value);
            if (value instanceof Map) {
                try {
                    @SuppressWarnings("unchecked")
                    Map<String, Object> dynamicValue = (Map<String, Object>) value;
                    InterfacePcapStatusListDTO interfaceDTO = new InterfacePcapStatusListDTO(dynamicValue);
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
