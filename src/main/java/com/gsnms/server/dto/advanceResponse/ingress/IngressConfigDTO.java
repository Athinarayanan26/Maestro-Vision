
/*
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
    //@JsonProperty(value = "Id")

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;


    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    private Map<String, Object> ingressParams = new HashMap<>();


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



    public Map<String, Object> toMap() {

        Map<String, Object> map = new HashMap<>();
        System.out.println("Converting DTO to Map:" + map);

        System.out.println("======actionsParams=====" + ingressParams);

        Map<String, Object> modifiedSflowParams = new HashMap<>();
        Map<String, Object> combMap = new HashMap<>();
        IngressConfigListDTO interfaceDTO;

        for (Map.Entry<String, Object> entry : ingressParams.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();

            System.out.println("====key & value===" + key + "," + value);

            // Split the key by "/"
            String[] keyParts = key.split("/");

            System.out.println("====keyParts===" + keyParts.length);

            // Check if keyParts contains more than just the prefix

                // Join all parts of the key except the first one (the prefix)
                String part2 = String.join("/", Arrays.copyOfRange(keyParts, 1, keyParts.length));

                System.out.println("part2" + part2);

                interfaceDTO = new IngressConfigListDTO();

                // Create a new dynamicAttributes map for this key-value pair
                Map<String, Object> dynamicAttributes = new HashMap<>();

            Map<String, Object> values = new HashMap<>();

                // Add part2 (new key without thme prefix) and value to dynamicAttributes
                dynamicAttributes.put(part2, value);

                System.out.println("===dynamicAttributes valueeeeeeee===" + dynamicAttributes);
                // Set dynamic attributes and retrieve the combined map
                combMap = (Map<String, Object>) interfaceDTO.toPatchMap(dynamicAttributes);
                System.out.println("combiiination"+combMap);
                System.out.println("combMap=========" + combMap);

                // Add to modifiedSflowParams
                modifiedSflowParams.putAll(combMap);


                System.out.println("=====modifiedSflowParams=======" + modifiedSflowParams);

        }
        Map<String, Object> resultMap = cleanMapKeys(modifiedSflowParams);
        System.out.println("=====modifiedSflowParams=======" + resultMap);
        return resultMap;
    }

    public Map<String, Object> cleanMapKeys(Map<String, Object> outputMap) {
        Map<String, Object> cleanedMap = new HashMap<>();

        for (Map.Entry<String, Object> entry : outputMap.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();

            // Remove leading slash from the key if it exists
            String cleanedKey = key.startsWith("/") ? key.substring(1) : key;

            // Add to the cleaned map
            cleanedMap.put(cleanedKey, value);
        }

        System.out.println("Cleaned Map: " + cleanedMap);
        return cleanedMap;
    }





    @JsonAnySetter
    public void setIngressParams(String key, Object value) {
        System.out.println("====setActionParams====");
        ingressParams.put(key, value);
        System.out.println("=ingressParams===="+ingressParams);
    }

    @JsonAnyGetter

    public Map<String, Object> getIngressParams() {
        System.out.println("====getActionsParams====");
        return ingressParams;
    }





/*
    public Map<String, Object> toPutMap() {
        Map<String, Object> map = new HashMap<>();
        System.out.println("Converting DTO to PUT Map: " + map);

        System.out.println("======ingressParams=====" + ingressParams);

        Map<String, Object> modifiedIngressParams = new HashMap<>();
        Map<String, Object> combMap = new HashMap<>();
        IngressConfigListDTO interfaceDTO;

        for (Map.Entry<String, Object> entry : ingressParams.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();

            System.out.println("====key & value===" + key + "," + value);

            // Split the key by "/"
            String[] keyParts = key.split("/");

            System.out.println("====keyParts===" + Arrays.toString(keyParts));

            // Check if keyParts contains more than just the prefix
            if (keyParts.length > 1) {
                // Join all parts of the key except the first one (the prefix)
                String part2 = String.join("/", Arrays.copyOfRange(keyParts, 1, keyParts.length));

                System.out.println("part2" + part2);

                interfaceDTO = new IngressConfigListDTO();

                // Create a new dynamicAttributes map for this key-value pair
                Map<String, Object> dynamicAttributes = new HashMap<>();

                // Add part2 (new key without the prefix) and value to dynamicAttributes
                dynamicAttributes.put(part2, value);

                System.out.println("===dynamicAttributes value===" + dynamicAttributes);
                // Set dynamic attributes and retrieve the combined map
                combMap = interfaceDTO.toIngressMap(dynamicAttributes);
                System.out.println("=====DYNAMIC=====" + dynamicAttributes);
                System.out.println("combMap=========" + combMap);

                // Add to modifiedIngressParams
                modifiedIngressParams.putAll(combMap);

                System.out.println("=====modifiedIngressParams=======" + modifiedIngressParams);
            }
        }
        System.out.println("=====modifiedIngressParams=======" + modifiedIngressParams);
        return modifiedIngressParams;
    }*/

//    public Map<String, Object> toPutMap() {
//        System.out.println("=====toputmap====");
//        Map<String, Object> map = new HashMap<>();
//        System.out.println("====interfsce"+interfaceId.entrySet());
//        for (Map.Entry<String, IngressConfigListDTO> entry : interfaceId.entrySet()) {
//            System.out.println("===insodee loop===");
//            String key = entry.getKey();
//            IngressConfigListDTO interfaceDTO = entry.getValue();
//            map.put(key, interfaceDTO != null ? interfaceDTO.toMap() : null);
//            System.out.println("mappppppppppppaeeeeeeeeee"+map);
//        }
//        return map;
//    }


 /*  public Map<String, Object> toPutMap() {
        System.out.println("=====toputmap====");
        Map<String, Object> map = new HashMap<>();

        System.out.println("====interfaces: " + interfaceId.entrySet());
        for (Map.Entry<String, IngressConfigListDTO> entry : interfaceId.entrySet()) {
            String key = entry.getKey();
            IngressConfigListDTO interfaceDTO = entry.getValue();

            // Add the entry to the map, handling nulls appropriately
            map.put(key, interfaceDTO != null ? interfaceDTO.toMap() : null);
            System.out.println("Current key: " + key + ", Mapped value: " + map.get(key));
        }

        return map;
    }


}
*/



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
    //@JsonProperty(value = "Id")

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;


    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    private Map<String, Object> ingressParams = new HashMap<>();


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


    public Map<String, Object> toMap() {

        Map<String, Object> map = new HashMap<>();
        System.out.println("Converting DTO to Map:" + map);

        System.out.println("======actionsParams=====" + ingressParams);

        Map<String, Object> modifiedSflowParams = new HashMap<>();
        Map<String, Object> combMap = new HashMap<>();
        IngressConfigListDTO interfaceDTO;

        for (Map.Entry<String, Object> entry : ingressParams.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();

            System.out.println("====key & value===" + key + "," + value);

            // Split the key by "/"
            String[] keyParts = key.split("/");

            System.out.println("====keyParts===" + keyParts.length);

            // Check if keyParts contains more than just the prefix

            // Join all parts of the key except the first one (the prefix)
            String part2 = String.join("/", Arrays.copyOfRange(keyParts, 1, keyParts.length));

            System.out.println("part2" + part2);

            interfaceDTO = new IngressConfigListDTO();

            // Create a new dynamicAttributes map for this key-value pair
            Map<String, Object> dynamicAttributes = new HashMap<>();

            Map<String, Object> values = new HashMap<>();

            // Add part2 (new key without thme prefix) and value to dynamicAttributes
            dynamicAttributes.put(part2, value);

            System.out.println("===dynamicAttributes valueeeeeeee===" + dynamicAttributes);
            // Set dynamic attributes and retrieve the combined map
            combMap = (Map<String, Object>) interfaceDTO.toPatchMap(dynamicAttributes);
            System.out.println("=====DYNAMIC=====" + dynamicAttributes);
            System.out.println("combMap=========" + combMap);

            // Add to modifiedSflowParams
            modifiedSflowParams.putAll(combMap);


            System.out.println("=====modifiedSflowParams=======" + modifiedSflowParams);

        }
        System.out.println("=====modifiedSflowParams=======" + modifiedSflowParams);
        return modifiedSflowParams;
    }


    @JsonAnySetter
    public void setIngressParams(String key, Object value) {
        System.out.println("====setActionParams====");
        ingressParams.put(key, value);
        System.out.println("=ingressParams===="+ingressParams);
    }

    @JsonAnyGetter

    public Map<String, Object> getIngressParams() {
        System.out.println("====getActionsParams====");
        return ingressParams;
    }



/*
    public Map<String, Object> toPutMap() {
        Map<String, Object> map = new HashMap<>();
        System.out.println("Converting DTO to PUT Map: " + map);

        System.out.println("======ingressParams=====" + ingressParams);

        Map<String, Object> modifiedIngressParams = new HashMap<>();
        Map<String, Object> combMap = new HashMap<>();
        IngressConfigListDTO interfaceDTO;

        for (Map.Entry<String, Object> entry : ingressParams.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();

            System.out.println("====key & value===" + key + "," + value);

            // Split the key by "/"
            String[] keyParts = key.split("/");

            System.out.println("====keyParts===" + Arrays.toString(keyParts));

            // Check if keyParts contains more than just the prefix
            if (keyParts.length > 1) {
                // Join all parts of the key except the first one (the prefix)
                String part2 = String.join("/", Arrays.copyOfRange(keyParts, 1, keyParts.length));

                System.out.println("part2" + part2);

                interfaceDTO = new IngressConfigListDTO();

                // Create a new dynamicAttributes map for this key-value pair
                Map<String, Object> dynamicAttributes = new HashMap<>();

                // Add part2 (new key without the prefix) and value to dynamicAttributes
                dynamicAttributes.put(part2, value);

                System.out.println("===dynamicAttributes value===" + dynamicAttributes);
                // Set dynamic attributes and retrieve the combined map
                combMap = interfaceDTO.toIngressMap(dynamicAttributes);
                System.out.println("=====DYNAMIC=====" + dynamicAttributes);
                System.out.println("combMap=========" + combMap);

                // Add to modifiedIngressParams
                modifiedIngressParams.putAll(combMap);

                System.out.println("=====modifiedIngressParams=======" + modifiedIngressParams);
            }
        }
        System.out.println("=====modifiedIngressParams=======" + modifiedIngressParams);
        return modifiedIngressParams;
    }*/

//    public Map<String, Object> toPutMap() {
//        System.out.println("=====toputmap====");
//        Map<String, Object> map = new HashMap<>();
//        System.out.println("====interfsce"+interfaceId.entrySet());
//        for (Map.Entry<String, IngressConfigListDTO> entry : interfaceId.entrySet()) {
//            System.out.println("===insodee loop===");
//            String key = entry.getKey();
//            IngressConfigListDTO interfaceDTO = entry.getValue();
//            map.put(key, interfaceDTO != null ? interfaceDTO.toMap() : null);
//            System.out.println("mappppppppppppaeeeeeeeeee"+map);
//        }
//        return map;
//    }


    public Map<String, Object> toPutMap() {
        System.out.println("=====toputmap====");
        Map<String, Object> map = new HashMap<>();

        System.out.println("====interfaces: " + interfaceId.entrySet());
        for (Map.Entry<String, IngressConfigListDTO> entry : interfaceId.entrySet()) {
            String key = entry.getKey();
            IngressConfigListDTO interfaceDTO = entry.getValue();

            // Add the entry to the map, handling nulls appropriately
            map.put(key, interfaceDTO != null ? interfaceDTO.toMap() : null);
            System.out.println("Current key: " + key + ", Mapped value: " + map.get(key));
        }

        return map;
    }


}