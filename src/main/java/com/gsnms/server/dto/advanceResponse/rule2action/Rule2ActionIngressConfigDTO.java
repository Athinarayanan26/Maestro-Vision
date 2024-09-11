package com.gsnms.server.dto.advanceResponse.rule2action;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.HashMap;
import java.util.Map;

public class Rule2ActionIngressConfigDTO {

//    @JsonProperty(value = "Id")
//    private Map<String, Object> interfaceId = new HashMap<>();
//
//
//    public Rule2ActionIngressConfigDTO(Map<String, Object> sflowMap) {
//        for (Map.Entry<String, Object> entry : sflowMap.entrySet()) {
//            String key = entry.getKey();
//            Object value = entry.getValue();
//            if (value instanceof Map) {
//                try {
//                    this.interfaceId.put(key, value);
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

    @JsonProperty(value = " Rule To Action")
    private Object rule_to_action;

    public Rule2ActionIngressConfigDTO(Map<String, Object> dynamicValue) {
        this.rule_to_action = dynamicValue.getOrDefault("rule_to_action", "");


    }
}
