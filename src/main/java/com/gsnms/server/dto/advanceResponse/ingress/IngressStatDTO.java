package com.gsnms.server.dto.advanceResponse.ingress;

import com.fasterxml.jackson.annotation.JsonAnyGetter;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.dto.advanceResponse.elag.ElagConfigListDTO;

import java.util.HashMap;
import java.util.Map;

public class IngressStatDTO {
    @JsonProperty(value = "Id")
    private Map<String, IngressStatListDTO> interfaceId = new HashMap<>();


    public IngressStatDTO(Map<String, Object> sflowMap) {
        for (Map.Entry<String, Object> entry : sflowMap.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            if (value instanceof Map) {
                try {
                    @SuppressWarnings("unchecked")
                    Map<String, Object> dynamicValue = (Map<String, Object>) value;

                    IngressStatListDTO interfaceDTO = new IngressStatListDTO(dynamicValue);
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

    @JsonAnyGetter
    public Map<String, IngressStatListDTO> getInterfaceId() {
        return interfaceId;
    }

}
