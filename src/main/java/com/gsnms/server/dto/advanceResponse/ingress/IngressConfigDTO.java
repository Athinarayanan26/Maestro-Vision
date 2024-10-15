package com.gsnms.server.dto.advanceResponse.ingress;
import com.fasterxml.jackson.annotation.JsonAnyGetter;
import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.HashMap;
import java.util.Map;
public class IngressConfigDTO {
    //@JsonProperty(value = "Id")
    private Map<String, IngressConfigListDTO> interfaceId = new HashMap<>();
    public IngressConfigDTO(Map<String, Object> sflowMap) {
        for (Map.Entry<String, Object> entry : sflowMap.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            if (value instanceof Map) {
                System.out.println("====value====="+value);
                try {
                    @SuppressWarnings("unchecked")
                    Map<String, Object> dynamicValue = (Map<String, Object>) value;
                    System.out.println("====dynamicValue====" +dynamicValue);
                    IngressConfigListDTO interfaceDTO = new IngressConfigListDTO(dynamicValue);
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
    public Map<String, IngressConfigListDTO> getInterfaceId() {
        return interfaceId;
    }
}