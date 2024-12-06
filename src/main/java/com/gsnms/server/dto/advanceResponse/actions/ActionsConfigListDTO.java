//package com.gsnms.server.dto.advanceResponse.actions;
//
//import com.fasterxml.jackson.annotation.JsonProperty;
//import com.fasterxml.jackson.databind.ObjectMapper;
//import lombok.Data;
//import lombok.NoArgsConstructor;
//
//import java.util.Arrays;
//import java.util.HashMap;
//import java.util.Map;
//import java.util.regex.Matcher;
//import java.util.regex.Pattern;
//
//@Data
////@AllArgsConstructor
//@NoArgsConstructor
//public class ActionsConfigListDTO  {
//    @JsonProperty(value = "Additional Action")
//    private Object additional_actions;
//
//    @JsonProperty(value = "Basic Action")
//    private Object basis_actions;
//
//   // private final ObjectMapper objectMapper = new ObjectMapper();
//
//
//    public ActionsConfigListDTO(Map<String, Object> mapServerObj) {
//        Map<String, Object> mapAdditionalObj = (Map<String, Object>) mapServerObj.get("additional_actions");
//        this.additional_actions = new ActionConfigAdditionalListDTO(mapAdditionalObj);
//
//        Map<String, Object> mapBasisObj = (Map<String, Object>) mapServerObj.get("basis_actions");
//        this.basis_actions = new ActionsConfigBasicListDTO(mapBasisObj);
//
//    }
//
//    public Map<String, Object> toMap(Map<String, Object> dynamicAttributes) {
//        Map<String, Object> resultMap = new HashMap<>();
//
//        if (this.additional_actions == null) {
//            this.additional_actions = new ActionConfigAdditionalListDTO(new HashMap<>()); // Initialize if null
//        }
//
//        if (this.additional_actions != null) {
//            ActionConfigAdditionalListDTO additionalActionsDTO = (ActionConfigAdditionalListDTO) this.additional_actions;
//
//            for (Map.Entry<String, Object> entry : dynamicAttributes.entrySet()) {
//                String key = entry.getKey();
//                String value = entry.getValue().toString();
//
//                // Split the key by '/'
//                String[] parts = key.split("/");
//                if (parts.length >= 3) {
//                    String mainSection = parts[1]; // e.g., "Additional Action"
//                    String dynamicKey = parts[2];  // e.g., "Sample Output"
//                    String actionValue = value.trim();  // Get action value
//
//                    // Process dynamic key and value
//                    if ("Additional Action".equalsIgnoreCase(mainSection)) {
//                        additionalActionsDTO.addDynamicValue(dynamicKey, actionValue);
//                        System.out.println("============");
//                    }
//                }
//            }
//        }
//
//        return resultMap;
//    }
//
//
//}


package com.gsnms.server.dto.advanceResponse.actions;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;
@Data
@AllArgsConstructor
@NoArgsConstructor
public class ActionsConfigListDTO {
    @JsonProperty(value = "Additional Action")
    private ActionConfigAdditionalListDTO additional_actions;

    @JsonProperty(value = "Basis Action")
    private ActionsConfigBasicListDTO basis_actions;

    public ActionsConfigListDTO(Map<String, Object> mapServerObj) {
        this.additional_actions = mapServerObj.containsKey("additional_actions")
                ? new ActionConfigAdditionalListDTO((Map<String, Object>) mapServerObj.get("additional_actions"))
                : new ActionConfigAdditionalListDTO(new HashMap<>());

        this.basis_actions = mapServerObj.containsKey("basis_actions")
                ? new ActionsConfigBasicListDTO((Map<String, Object>) mapServerObj.get("basis_actions"))
                : new ActionsConfigBasicListDTO(new HashMap<>());
    }
/*
        if (mapServerObj.containsKey("additional_actions")) {
            Map<String, Object> mapAdditionalObj = (Map<String, Object>) mapServerObj.get("additional_actions");
            this.additional_actions = new ActionConfigAdditionalListDTO(mapAdditionalObj);
        }

        if (mapServerObj.containsKey("basis_actions")) {
            Map<String, Object> mapBasisObj = (Map<String, Object>) mapServerObj.get("basis_actions");
            this.basis_actions = new ActionsConfigBasicListDTO(mapBasisObj);
        }
    }*/



    public Map<String, Object> toMap(Map<String, Object> dynamicAttributes) {
        System.out.println("====listvalue====" + dynamicAttributes);
        Map<String, Object> resultMap = new HashMap<>();


        // Process dynamic attributes
        for (Map.Entry<String, Object> entry : dynamicAttributes.entrySet()) {
            String key = entry.getKey();
            String value = entry.getValue().toString();


            // Split the key by '/'
            String[] parts = key.split("/");
            System.out.println("partsssss"+parts.length);
            if (parts.length >= 3) {
                // Check if the first part is "Additional Action" and create a new map for the remaining parts
                if (parts[0].equals("Additional Action")) {
                    this.additional_actions = new ActionConfigAdditionalListDTO(new HashMap<>());
                    String attrMapping = String.valueOf(new HashMap<>());
                    attrMapping = "additional_actions";
                    // Create a new map to hold the remaining attributes
                    Map<String, Object> remainingAttributes = new HashMap<>();
                    String remainingKey = parts[1] + "/" + parts[2]; // Combine the remaining parts
                    // Put the remaining key and value into the new map
                    remainingAttributes.put(remainingKey, value);
                    // Call toMap method on additional_actions to get its attributes using the new map
                    Map<String, Object> additionalActionMap = additional_actions.toMap(remainingAttributes);
                    // Flatten the structure by combining keys
                    for (Map.Entry<String, Object> additionalEntry : additionalActionMap.entrySet()) {
                        //   String flattenedKey = "additional_actions/" + additionalEntry.getKey();
                        String flattenedKey = attrMapping + "/" + additionalEntry.getKey();
                        resultMap.put(flattenedKey, additionalEntry.getValue());
                    }
                }
            }

            if (parts[0].equals("Basic Action")) {
                System.out.println("Basis Action===========");
                this.basis_actions = new ActionsConfigBasicListDTO(new HashMap<>());
                String attrMapping = String.valueOf(new HashMap<>());
                attrMapping ="basis_actions";
                // Create a new map to hold the remaining attributes
                Map<String, Object> remainingAttributes = new HashMap<>();
                String remainingKey = parts[1] ; // Combine the remaining parts
                // Put the remaining key and value into the new map
                remainingAttributes.put(remainingKey, value);
                // Call toMap method on additional_actions to get its attributes using the new map
                Map<String, Object> additionalActionMap = basis_actions.toMap(remainingAttributes);
                // Flatten the structure by combining keys
                for (Map.Entry<String, Object> additionalEntry : additionalActionMap.entrySet()) {
                    //   String flattenedKey = "additional_actions/" + additionalEntry.getKey();
                    String flattenedKey = attrMapping + "/" + additionalEntry.getKey();
                    System.out.println("====flattenedKey==="+flattenedKey);
                    resultMap.put(flattenedKey, additionalEntry.getValue());
                }
            }
        }
        return resultMap;
    }


    public Map<String, Object> toPutMap() {
        Map<String, Object> map = new HashMap<>();
        if (additional_actions != null) {
            System.out.println("insode");
            map.put("additional_actions", additional_actions.toPutMap());
        }
        if (basis_actions != null) {
            map.put("basis_actions", basis_actions.toPutMap());
        }
        return map;
    }
}















