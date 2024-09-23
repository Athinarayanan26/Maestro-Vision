package com.gsnms.server.dto.advanceResponse.ingress;

import com.fasterxml.jackson.annotation.JsonAnyGetter;
import java.util.HashMap;
import java.util.Map;

public class IngressStatusDTO {

    // Removed the @JsonProperty annotation here, just keeping the map
    private Map<String, IngressStatusListDTO> interfaceId = new HashMap<>();

    public IngressStatusDTO(Map<String, Object> sflowMap) {
        // Iterate through the map only if it's not null
        for (Map.Entry<String, Object> entry : sflowMap.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();

            if (value instanceof Map) {
                try {
                    @SuppressWarnings("unchecked")
                    Map<String, Object> dynamicValue = (Map<String, Object>) value;

                    // Instantiate IngressStatusListDTO
                    IngressStatusListDTO interfaceDTO = new IngressStatusListDTO(dynamicValue);
                    this.interfaceId.put(key, interfaceDTO);  // Add to the map
                } catch (ClassCastException e) {
                    System.err.println("Failed to cast value to Map<String, Object> for key: " + key);
                }
            } else {
                System.err.println("Unexpected value type for key: " + key);
            }
        }
    }

    // Use @JsonAnyGetter to serialize the map directly
    @JsonAnyGetter
    public Map<String, IngressStatusListDTO> getInterfaceId() {
        return interfaceId;
    }
}
