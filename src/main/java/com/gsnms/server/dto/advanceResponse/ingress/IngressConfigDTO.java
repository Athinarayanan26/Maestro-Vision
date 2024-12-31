package com.gsnms.server.dto.advanceResponse.ingress;
import com.fasterxml.jackson.annotation.*;
import com.gsnms.server.dto.advanceResponse.actions.ActionsConfigListDTO;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.*;


import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
//import org.springframework.beans.factory.annotation.Autowired;

//import java.util.ArrayList;
import java.util.HashMap;
//import java.util.List;
import java.util.Map;


@AllArgsConstructor



@Data
//@AllArgsConstructor
@NoArgsConstructor
public class IngressConfigDTO {

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;


    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;


    @JsonProperty("Ingress Params")
    private Map<String, Object> ingressParams = new HashMap<>();

    @JsonProperty("Ingress Id")
    private Map<String, IngressConfigListDTO> ingressId = new HashMap<>();

    public IngressConfigDTO(Map<String, Object> sflowMap) {
        for (Map.Entry<String, Object> entry : sflowMap.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            if (value instanceof Map) {
                try {
                    @SuppressWarnings("unchecked")
                    Map<String, Object> dynamicValue = (Map<String, Object>) value;
                    IngressConfigListDTO interfaceDTO = new IngressConfigListDTO(dynamicValue);
                    this.ingressId.put(key, interfaceDTO);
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

        System.out.println("mapping to");

        Map<String, Object> map = new HashMap<>();
        Map<String, Object> modifiedSflowParams = new HashMap<>();
        Map<String, Object> combMap = new HashMap<>();
        IngressConfigListDTO interfaceDTO;

        for (Map.Entry<String, Object> entry : ingressParams.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();

            // Split the key by "/"
            String[] keyParts = key.split("/");

            // Check if keyParts contains more than just the prefix

                // Join all parts of the key except the first one (the prefix)
                String part2 = String.join("/", Arrays.copyOfRange(keyParts, 1, keyParts.length));

                interfaceDTO = new IngressConfigListDTO();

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


    @JsonAnyGetter
    public Map<String, Object> getIngressParams() {
        return ingressParams;
    }


   public Map<String, Object> toPutMap() {


        System.out.println("mapping");
         Map<String, Object> map = new HashMap<>();

         for (Map.Entry<String, IngressConfigListDTO> entry : ingressId.entrySet()) {
            String key = entry.getKey();
            IngressConfigListDTO interfaceDTO = entry.getValue();

            // Add the entry to the map, handling nulls appropriately
            map.put(key, interfaceDTO != null ? interfaceDTO.toMap() : null);
        }
        return map;
    }

}