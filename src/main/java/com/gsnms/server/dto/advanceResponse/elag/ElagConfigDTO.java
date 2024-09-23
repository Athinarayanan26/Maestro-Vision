package com.gsnms.server.dto.advanceResponse.elag;

import com.fasterxml.jackson.annotation.JsonAnySetter;
import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.databind.MapperFeature;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@Data
//@AllArgsConstructor
@NoArgsConstructor
public class ElagConfigDTO {

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String configId;//only for delete


    private Map<String, ElagConfigListDTO> interfaceId = new HashMap<>();


    public ElagConfigDTO(Map<String, Object> sflowMap) {
        for (Map.Entry<String, Object> entry : sflowMap.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            if (value instanceof Map) {
                try {

                //    @SuppressWarnings("unchecked")

//                    @SuppressWarnings("unchecked")

                    @SuppressWarnings("unchecked")
                    Map<String, Object> dynamicValue = (Map<String, Object>) value;
                    ElagConfigListDTO interfaceDTO = new ElagConfigListDTO(dynamicValue);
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

    @JsonAnySetter
    public void setDynamicField(String key, Object value) {
        // Check if the key is not "deviceId", then treat it as dynamic
        if (!"deviceId".equals(key) && value instanceof Map) {
            @SuppressWarnings("unchecked")
            ObjectMapper objectMapper = new ObjectMapper();
            objectMapper.configure(MapperFeature.USE_ANNOTATIONS, false);
            Map<String, Object> dynamicValue = (Map<String, Object>) value;
            ElagConfigListDTO interfaceDTO = new ElagConfigListDTO(dynamicValue);
            this.interfaceId.put(key, interfaceDTO);
        }
    }

}
