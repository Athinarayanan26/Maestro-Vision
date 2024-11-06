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
public class InterfaceConfigDTO {


    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;


    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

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
        System.out.println("=====toputmap====");
        Map<String, Object> map = new HashMap<>();

        System.out.println("====interfaces: " + interfaceId.entrySet());
        for (Map.Entry<String, InterfaceConfigListDTO> entry : interfaceId.entrySet()) {
            String key = entry.getKey();
            InterfaceConfigListDTO interfaceDTO = entry.getValue();

            // Add the entry to the map, handling nulls appropriately
            map.put(key, interfaceDTO != null ? interfaceDTO.toMap() : null);
            System.out.println("Current key: " + key + ", Mapped value: " + map.get(key));
        }
        return map;
    }
}
