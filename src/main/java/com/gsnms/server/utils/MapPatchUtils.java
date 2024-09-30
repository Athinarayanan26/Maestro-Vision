package com.gsnms.server.utils;

import com.gsnms.server.dto.advancePacketBroker.SetNetflowConfigDTO;
import com.gsnms.server.dto.advanceResponse.IpReassStatDTO;
import com.gsnms.server.dto.advanceResponse.flowRegex.FlowRegexConfigDTO;
import com.gsnms.server.dto.advanceResponse.flows.FlowConfigDTO;
import com.gsnms.server.dto.advanceResponse.flows.NetflowConfigDTO;
import com.gsnms.server.dto.advanceResponse.flows.SflowConfigDTO;
import com.gsnms.server.dto.advanceResponse.flows.SflowConfigInterfaceDTO;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
@Service
public class MapPatchUtils {
    public List<Map<String, Object>> getNetflowConfig(NetflowConfigDTO deviceBaseDTO) {

        System.out.println("Received SetNetflowConfigDTO: " + deviceBaseDTO);
        Map<String, Object> mapRequest = new HashMap<>();
        List<Map<String, Object>> patchOperations = new ArrayList<>();

        Map<String, Object> dtoFields = deviceBaseDTO.toMap();

        for (Map.Entry<String, Object> entry : dtoFields.entrySet()) {
            Map<String, Object> operation = new HashMap<>();
            operation.put("op", "replace");
            operation.put("path", "/" + entry.getKey());
            operation.put("value", entry.getValue());
            patchOperations.add(operation);
        }

//        mapRequest.put(patchOperations);

        return patchOperations;

    }


    public List<Map<String, Object>> getIpReassStat(IpReassStatDTO deviceBaseDTO) {
        System.out.println("Received SetNetflowConfigDTO: " + deviceBaseDTO);
        Map<String, Object> mapRequest = new HashMap<>();
        List<Map<String, Object>> patchOperations = new ArrayList<>();

        Map<String, Object> dtoFields = deviceBaseDTO.toMap();

        for (Map.Entry<String, Object> entry : dtoFields.entrySet()) {
            Map<String, Object> operation = new HashMap<>();
            operation.put("op", "replace");
            operation.put("path", "/" + entry.getKey());
            operation.put("value", entry.getValue());
            patchOperations.add(operation);
        }

//        mapRequest.put(patchOperations);

        return patchOperations;
    }



    private List<Map<String, Object>> createPatchOperations(Map<String, Object> dtoFields) {
        List<Map<String, Object>> patchOperations = new ArrayList<>();

        // Iterate through the dtoFields to process each entry
        for (Map.Entry<String, Object> entry : dtoFields.entrySet()) {
            String key = entry.getKey(); // e.g., "Sflow Sampled Ethernet Enable"
            Object value = entry.getValue();

            // Split the key using "/" as a delimiter, if necessary
            String[] splitKeys = key.split("/");

            // Only consider the second part (or the main key if no split)
            String secondPart = splitKeys.length > 1 ? splitKeys[1] : key;

            // Create an operation map with the extracted second part
            Map<String, Object> operation = new HashMap<>();
            operation.put("op", "replace");

            // The "path" is constructed with "/" followed by the second part
            operation.put("path", "/" + secondPart);

            // Set the original value
            operation.put("value", value);

            // Add the operation to the patchOperations list
            patchOperations.add(operation);
        }

        return patchOperations;
    }


    public List<Map<String, Object>> getSflowConfig(SflowConfigDTO deviceBaseDTO) {
        // Convert DTO to Map
        Map<String, Object> dtoFields = (Map<String, Object>) deviceBaseDTO.toMap();
        return createPatchOperations(dtoFields);
    }


    public List<Map<String, Object>> getFlowRegexConfig(FlowRegexConfigDTO deviceBaseDTO) {

        System.out.println("Received SetNetflowConfigDTO: " + deviceBaseDTO);
        Map<String, Object> mapRequest = new HashMap<>();
        List<Map<String, Object>> patchOperations = new ArrayList<>();

        Map<String, Object> dtoFields = deviceBaseDTO.toMap();

        for (Map.Entry<String, Object> entry : dtoFields.entrySet()) {
            Map<String, Object> operation = new HashMap<>();
            operation.put("op", "replace");
            operation.put("path", "/" + entry.getKey());
            operation.put("value", entry.getValue());
            patchOperations.add(operation);
        }

//        mapRequest.put(patchOperations);

        return patchOperations;

    }

    public List<Map<String, Object>> getFlowStat(FlowConfigDTO deviceBaseDTO) {

        System.out.println("Received SetNetflowConfigDTO: " + deviceBaseDTO);
        Map<String, Object> mapRequest = new HashMap<>();
        List<Map<String, Object>> patchOperations = new ArrayList<>();

        Map<String, Object> dtoFields = deviceBaseDTO.toMap();

        for (Map.Entry<String, Object> entry : dtoFields.entrySet()) {
            Map<String, Object> operation = new HashMap<>();
            operation.put("op", "replace");
            operation.put("path", "/" + entry.getKey());
            operation.put("value", entry.getValue());
            patchOperations.add(operation);
        }

//        mapRequest.put(patchOperations);

        return patchOperations;

    }
/*
    public List<Map<String, Object>> getSflowConfig(SflowConfigDTO deviceBaseDTO) {
        System.out.println("Received SetSflowConfigDTO: " + deviceBaseDTO);
        List<Map<String, Object>> patchOperations = new ArrayList<>();
        System.out.println("=========patchOperations========" + patchOperations);

        // Convert DTO to Map
        Map<String, Object> dtoFields = deviceBaseDTO.toMap();

        // Extract and format sflowParams
        if (deviceBaseDTO.getSflowParams() != null) {
            for (Map.Entry<String, Object> entry : deviceBaseDTO.getSflowParams().entrySet()) {
                String formattedKey = entry.getKey(); // Get key like "C1/Sflow Counters Enable"
                Integer value = (Integer) entry.getValue(); // Get value like 1

                // Create a formatted string like "Sflow Counters Enable=1"
                String formattedParam = formattedKey.split("/")[1] + "=" + value;
                System.out.println("====formattedParam===="+formattedParam);

                // Create a map to store the operation
                Map<String, Object> operation = new HashMap<>();
                operation.put(formattedParam, value);

                // Add the operation to the list of patch operations
                patchOperations.add(operation);
            }
        }

        // You may want to add additional logic to handle other fields as necessary

        return patchOperations;
    }*/

  /*
  public List<Map<String, Object>> getSflowConfig(SflowConfigDTO deviceBaseDTO) {
      System.out.println("Received SetSflowConfigDTO: " + deviceBaseDTO);
      List<Map<String, Object>> patchOperations = new ArrayList<>();
      System.out.println("=========patchOperations========"+patchOperations);

      System.out.println("======baseDTO=====" +deviceBaseDTO);


      //Map<String, Object> dtoFields = deviceBaseDTO.toMap();

      return patchOperations;




  }*/

//    public List<Map<String, Object>> getSflowIntfConfig(SflowConfigInterfaceDTO deviceBaseDTO) {
//        System.out.println("Received SetSflowConfigDTO: " + deviceBaseDTO);
//        List<Map<String, Object>> patchOperations = new ArrayList<>();
//        System.out.println("=========patchOperations========"+patchOperations);
//
//        System.out.println("======baseDTO=====" +deviceBaseDTO);
//
//
//        //Map<String, Object> dtoFields = deviceBaseDTO.toMap();
//
//        return patchOperations;
//    }
}
