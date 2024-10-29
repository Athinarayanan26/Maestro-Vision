//package com.gsnms.server.dto.advanceResponse.ingress;
//
//import com.fasterxml.jackson.annotation.*;
//import com.gsnms.server.dto.advanceResponse.actions.ActionsConfigListDTO;
//import lombok.Data;
//import lombok.NoArgsConstructor;
//
//import java.util.*;
//
//
//import com.fasterxml.jackson.annotation.JsonProperty;
//import com.gsnms.server.utils.AdvanceCommonUtils;
//import lombok.AllArgsConstructor;
//import lombok.Data;
//import lombok.NoArgsConstructor;
////import org.springframework.beans.factory.annotation.Autowired;
//
////import java.util.ArrayList;
//import java.util.HashMap;
////import java.util.List;
//import java.util.Map;
//
//
//@AllArgsConstructor
//
//
//
//@Data
////@AllArgsConstructor
//@NoArgsConstructor
//
//public class IngressStatDTO {
//    @JsonProperty(value = "Id")
//    private Map<String, IngressStatListDTO> interfaceId = new HashMap<>();
//
//    @JsonInclude(JsonInclude.Include.NON_NULL)
//    private String deviceId;
//
//
//    @JsonInclude(JsonInclude.Include.NON_NULL)
//    private Boolean isUpdate;
//
//    private Map<String, Object> ingressParams = new HashMap<>();
//
//    public IngressStatDTO(Map<String, Object> sflowMap) {
//        for (Map.Entry<String, Object> entry : sflowMap.entrySet()) {
//            String key = entry.getKey();
//            Object value = entry.getValue();
//            if (value instanceof Map) {
//                try {
//                    @SuppressWarnings("unchecked")
//                    Map<String, Object> dynamicValue = (Map<String, Object>) value;
//
//                    IngressStatListDTO interfaceDTO = new IngressStatListDTO(dynamicValue);
//                    this.interfaceId.put(key, interfaceDTO);
//                } catch (ClassCastException e) {
//                    // Handle the exception or log it if the cast fails
//                    System.err.println("Failed to cast value to Map<String, Object> for key: " + key);
//                }
//            } else {
//                // Log or handle the case where value is not a Map
//                System.err.println("Unexpected value type for key: " + key);
//
//            }
//
//        }
//    }
//
//    @JsonAnyGetter
//    public Map<String, IngressStatListDTO> getInterfaceId() {
//        return interfaceId;
//    }
//
//
//
//
////    public Object toMap() {
////    }
//
//
//    public Map<String, Object> toMap() {
//
//        Map<String, Object> map = new HashMap<>();
//        System.out.println("Converting DTO to Map:" + map);
//
//        System.out.println("======actionsParams=====" + ingressParams);
//
//        Map<String, Object> modifiedSflowParams = new HashMap<>();
//        Map<String, Object> combMap = new HashMap<>();
//        IngressStatListDTO interfaceDTO;
//
//        for (Map.Entry<String, Object> entry : ingressParams.entrySet()) {
//            String key = entry.getKey();
//            Object value = entry.getValue();
//
//            System.out.println("====key & value===" + key + "," + value);
//
//            // Split the key by "/"
//            String[] keyParts = key.split("/");
//
//            System.out.println("====keyParts===" + keyParts.length);
//
//            // Check if keyParts contains more than just the prefix
//
//            // Join all parts of the key except the first one (the prefix)
//            String part2 = String.join("/", Arrays.copyOfRange(keyParts, 1, keyParts.length));
//
//            System.out.println("part2" + part2);
//
//            interfaceDTO = new IngressStatListDTO();
//
//            // Create a new dynamicAttributes map for this key-value pair
//            Map<String, Object> dynamicAttributes = new HashMap<>();
//
//            Map<String, Object> values = new HashMap<>();
//
//            // Add part2 (new key without thme prefix) and value to dynamicAttributes
//            dynamicAttributes.put(part2, value);
//
//            System.out.println("===dynamicAttributes valueeeeeeee===" + dynamicAttributes);
//            // Set dynamic attributes and retrieve the combined map
//            combMap = (Map<String, Object>) interfaceDTO.toPatchMap(dynamicAttributes);
//            System.out.println("=====DYNAMIC=====" + dynamicAttributes);
//            System.out.println("combMap=========" + combMap);
//
//            // Add to modifiedSflowParams
//            modifiedSflowParams.putAll(combMap);
//
//
//            System.out.println("=====modifiedSflowParams=======" + modifiedSflowParams);
//
//        }
//        System.out.println("=====modifiedSflowParams=======" + modifiedSflowParams);
//        return modifiedSflowParams;
//    }
//
//
//    @JsonAnySetter
//    public void setIngressParams(String key, Object value) {
//        System.out.println("====setActionParams====");
//        ingressParams.put(key, value);
//        System.out.println("=ingressParams===="+ingressParams);
//    }
//
//    @JsonAnyGetter
//
//    public Map<String, Object> getIngressParams() {
//        System.out.println("====getActionsParams====");
//        return ingressParams;
//    }
//
//}


package com.gsnms.server.dto.advanceResponse.ingress;

import com.fasterxml.jackson.annotation.JsonAnyGetter;
import com.fasterxml.jackson.annotation.JsonAnySetter;
import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.dto.advanceResponse.actions.ActionsConfigListDTO;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Arrays;
import java.util.HashMap;
import java.util.Map;

@AllArgsConstructor
@Data
@NoArgsConstructor
public class IngressStatDTO {
    @JsonProperty(value = "Id")
    private Map<String, IngressStatListDTO> interfaceId = new HashMap<>();

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    private Map<String, Object> ingressParams = new HashMap<>();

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

    // Removed @JsonAnyGetter from getInterfaceId() to avoid conflicts
    public Map<String, IngressStatListDTO> getInterfaceId() {
        return interfaceId;
    }

    public Map<String, Object> toMap() {
        Map<String, Object> modifiedSflowParams = new HashMap<>();
        Map<String, Object> combMap;
        IngressStatListDTO interfaceDTO;

        for (Map.Entry<String, Object> entry : ingressParams.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();

            // Split the key by "/"
            String[] keyParts = key.split("/");
            String part2 = String.join("/", Arrays.copyOfRange(keyParts, 1, keyParts.length));

            interfaceDTO = new IngressStatListDTO();

            // Create a new dynamicAttributes map for this key-value pair
            Map<String, Object> dynamicAttributes = new HashMap<>();
            dynamicAttributes.put(part2, value);

            // Set dynamic attributes and retrieve the combined map
            combMap = (Map<String, Object>) interfaceDTO.toPatchMap(dynamicAttributes);

            // Add to modifiedSflowParams
            modifiedSflowParams.putAll(combMap);
        }

        return modifiedSflowParams;
    }

    // Using @JsonAnyGetter only on getIngressParams() to handle dynamic properties
    @JsonAnyGetter
    public Map<String, Object> getIngressParams() {
        System.out.println("====getActionsParams====");
        return ingressParams;
    }

    @JsonAnySetter
    public void setIngressParams(String key, Object value) {
        System.out.println("====setIngressParams====");
        ingressParams.put(key, value);
        System.out.println("=ingressParams====" + ingressParams);
    }

}

