package com.gsnms.server.dto.advanceResponse.interfaces;

import com.fasterxml.jackson.annotation.JsonAnyGetter;
import com.fasterxml.jackson.annotation.JsonAnySetter;
import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.dto.advanceResponse.ingress.IngressConfigListDTO;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Arrays;
import java.util.HashMap;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class InterfaceConfigDTO {

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    private Map<String, Object> interfaceParams = new HashMap<>();

    @JsonProperty(value = "Interface Id") //this is for Dynamic interface name list
    private Map<String, InterfaceConfigListDTO> interfaceId = new HashMap<>();

    public InterfaceConfigDTO(Map<String, Object> dynamicMap) {
        for (Map.Entry<String, Object> entry : dynamicMap.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            if (value instanceof Map) {
                try {
                    @SuppressWarnings("unchecked")
                    Map<String, Object> dynamicValue = (Map<String, Object>) value;

                    InterfaceConfigListDTO interfaceDTO = new InterfaceConfigListDTO(dynamicValue);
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

    public Map<String, Object> toPutMap() {

        Map<String, Object> map = new HashMap<>();

        for (Map.Entry<String, InterfaceConfigListDTO> entry : interfaceId.entrySet()) {
            String key = entry.getKey();
            InterfaceConfigListDTO interfaceDTO = entry.getValue();

            // Add the entry to the map, handling nulls appropriately
            map.put(key, interfaceDTO != null ? interfaceDTO.toMap() : null);
        }
        return map;
    }

    public Map<String, Object> toMap() {

        Map<String, Object> map = new HashMap<>();
        Map<String, Object> modifiedSflowParams = new HashMap<>();
        Map<String, Object> combMap = new HashMap<>();
        InterfaceConfigListDTO interfaceDTO;

        for (Map.Entry<String, Object> entry : interfaceParams.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();

            // Split the key by "/"
            String[] keyParts = key.split("/");

            // Join all parts of the key except the first one (the prefix)
            String part2 = String.join("/", Arrays.copyOfRange(keyParts, 1, keyParts.length));

            interfaceDTO = new InterfaceConfigListDTO();

            // Create a new dynamicAttributes map for this key-value pair
            Map<String, Object> dynamicAttributes = new HashMap<>();

            Map<String, Object> values = new HashMap<>();

            // Add part2 (new key without thme prefix) and value to dynamicAttributes
            dynamicAttributes.put(part2, value);

            // Set dynamic attributes and retrieve the combined map
            combMap = (Map<String, Object>) interfaceDTO.toPatchMap(dynamicAttributes);

            // Add to modifiedSflowParams
            modifiedSflowParams.putAll(combMap);
        }
        return modifiedSflowParams;
    }
}
