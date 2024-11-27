package com.gsnms.server.dto.advanceResponse.interfaces;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor

public class InterfaceIntfConfigDTO {

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean interfaceid;


    @JsonProperty(value = "Interface Id") //this is for Dynamic interface name list
    private Map<String, InterfaceIntfConfigListDTO> interfaceId = new HashMap<>();

    public InterfaceIntfConfigDTO(Map<String, Object> jsonObject) {

        for (Map.Entry<String, Object> entry : jsonObject.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            if (value instanceof Map) {
                try {
                    @SuppressWarnings("unchecked")
                    Map<String, Object> dynamicValue = (Map<String, Object>) value;

                    InterfaceIntfConfigListDTO interfaceDTO = new InterfaceIntfConfigListDTO(dynamicValue);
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

    public Map<String, Object> toMap() {
        Map<String, Object> map = new HashMap<>();
        for (Map.Entry<String, InterfaceIntfConfigListDTO> entry : interfaceId.entrySet()) {
            String key = entry.getKey();
            InterfaceIntfConfigListDTO interfaceDTO = entry.getValue();
            map.put(key, interfaceDTO != null ? interfaceDTO.toMap() : null);
        }
        return map;
    }
}
