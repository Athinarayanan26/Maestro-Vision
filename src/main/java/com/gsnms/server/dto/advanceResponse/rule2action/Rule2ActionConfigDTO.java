package com.gsnms.server.dto.advanceResponse.rule2action;

import com.fasterxml.jackson.annotation.JsonAnyGetter;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.dto.advanceResponse.ingress.IngressConfigListDTO;
import com.gsnms.server.dto.advanceResponse.rule2action.Rule2ActionConfigListDTO;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@Data
//@AllArgsConstructor
@NoArgsConstructor
public class Rule2ActionConfigDTO {
    @JsonProperty(value = "Id")
    private Map<String, Rule2ActionConfigListDTO> interfaceId = new HashMap<>();


    public Rule2ActionConfigDTO(Map<String, Object> sflowMap) {
        for (Map.Entry<String, Object> entry : sflowMap.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            if (value instanceof Map) {
                try {
                    @SuppressWarnings("unchecked")
                    Map<String, Object> dynamicValue = (Map<String, Object>) value;

                    Rule2ActionConfigListDTO interfaceDTO = new Rule2ActionConfigListDTO(dynamicValue);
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
//    @JsonAnyGetter
//    public Map<String, Rule2ActionConfigListDTO> getInterfaceId() {
//        return interfaceId;
//    }

}
