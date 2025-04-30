package com.gsnms.server.dto.advanceResponse.actions;

import com.fasterxml.jackson.annotation.*;
//import com.gsnms.server.dto.advancePacketBroker.actions.SetActionsConfigListDTO;
import com.gsnms.server.dto.advanceResponse.elag.ElagConfigListDTO;
import com.gsnms.server.dto.advanceResponse.flows.SflowConfigInterfaceDTO;
import com.gsnms.server.dto.advanceResponse.ingress.IngressConfigListDTO;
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
public class ActionsConfigDTO {

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;


    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    private Map<String, Object> actionsParams = new HashMap<>();


    @JsonProperty(value = "Id")
    private Map<String, ActionsConfigListDTO> interfaceId = new HashMap<>();

    @JsonProperty(value = "ActionList")
    private Map<String, Object> actionList = new HashMap<>();

    public ActionsConfigDTO(Map<String, Object> sflowMap) {
        String actionvalue = "/rest/v1/actions/";
        for (Map.Entry<String, Object> entry : sflowMap.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();

            // Ensure 'value' is a String and check if it contains the target string // Skip for ActionList
            if (value instanceof String && ((String) value).contains(actionvalue)) {
                this.actionList.put(key, Collections.emptyMap());
            } else if (value instanceof Map) {
                try {
                    @SuppressWarnings("unchecked")
                    Map<String, Object> dynamicValue = (Map<String, Object>) value;

                    ActionsConfigListDTO interfaceDTO = new ActionsConfigListDTO(dynamicValue);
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
        //System.out.println("Converting DTO to Map:" + map);

        //System.out.println("======actionsParams====="+actionsParams);

        Map<String, Object> modifiedSflowParams = new HashMap<>();
        Map<String, Object> combMap = new HashMap<>();
        ActionsConfigListDTO interfaceDTO;

        for (Map.Entry<String, Object> entry : actionsParams.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();

            // Split the key by "/"
            String[] keyParts = key.split("/");

            //System.out.println("====keyParts==="+keyParts);

            // Check if keyParts contains more than just the prefix
            if (keyParts.length > 1) {
                // Join all parts of the key except the first one (the prefix)
                String part2 = String.join("/", Arrays.copyOfRange(keyParts, 1, keyParts.length));


                interfaceDTO = new ActionsConfigListDTO();

                // Create a new dynamicAttributes map for this key-value pair
                Map<String, Object> dynamicAttributes = new HashMap<>();

                // Add part2 (new key without thme prefix) and value to dynamicAttributes
                dynamicAttributes.put(part2, value);

                //System.out.println("===dynamicAttributes valueeeeeeee==="+dynamicAttributes);
                // Set dynamic attributes and retrieve the combined map
                combMap = interfaceDTO.toMap(dynamicAttributes);
                //System.out.println("=====DYNAMIC=====" + dynamicAttributes);
                //System.out.println("combMap=========" + combMap);

                // Add to modifiedSflowParams
                modifiedSflowParams.putAll(combMap);


                //System.out.println("=====modifiedSflowParams======="+modifiedSflowParams);
            }
        }
        //System.out.println("=====modifiedSflowParams======="+modifiedSflowParams);
        return modifiedSflowParams;
    }



    @JsonAnySetter
    public void setActionParams(String key, Object value) {
        //System.out.println("====setActionParams====");
        actionsParams.put(key, value);
        //System.out.println("==actionsParams=="+actionsParams);
    }

    @JsonAnyGetter

    public Map<String, Object> getActionsParams() {
        return actionsParams;
    }


    public Map<String, Object> toPutMap() {
        Map<String, Object> map = new HashMap<>();
        //System.out.println("to put mapping");
        for (Map.Entry<String, ActionsConfigListDTO> entry : interfaceId.entrySet()) {
            //System.out.println("insode for loop");
            String key = entry.getKey();
            ActionsConfigListDTO interfaceDTO = entry.getValue();
            map.put(key, interfaceDTO != null ? interfaceDTO.toPutMap() : null);
        }
        return map;
    }
}
