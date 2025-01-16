package com.gsnms.server.dto.advanceResponse.lldp;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.dto.advanceResponse.interfaces.InterfaceStatusListDTO;
import org.json.JSONObject;

import java.util.HashMap;
import java.util.Map;

public class LldpStatDTO {

    @JsonProperty(value = "Interface Id") //this is for Dynamic interface name list
    private Map<String, LldpStatListDTO> interfaceId = new HashMap<>();

    public LldpStatDTO (Map<String, Object> dynamicMap) {
        for (Map.Entry<String, Object> entry : dynamicMap.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            if (value instanceof Map) {
                try {
                    @SuppressWarnings("unchecked")
                    Map<String, Object> dynamicValue = (Map<String, Object>) value;

                    LldpStatListDTO lldpStatListDTO = new LldpStatListDTO(dynamicValue);
                    this.interfaceId.put(key, lldpStatListDTO);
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