//package com.gsnms.server.utils;
//
//import com.gsnms.server.dto.advancePacketBroker.SetNetflowConfigDTO;
//import com.gsnms.server.dto.advanceResponse.flows.NetflowConfigDTO;
//import com.gsnms.server.dto.advanceResponse.http.HttpConfigDTO;
//import org.springframework.stereotype.Service;
//
//import java.util.ArrayList;
//import java.util.HashMap;
//import java.util.List;
//import java.util.Map;
//@Service
//public class MapPatchUtils {
//    public List<Map<String, Object>> getNetflowConfig(NetflowConfigDTO deviceBaseDTO) {
//
//        System.out.println("Received SetNetflowConfigDTO: " + deviceBaseDTO);
//        Map<String, Object> mapRequest = new HashMap<>();
//        List<Map<String, Object>> patchOperations = new ArrayList<>();
//
//        Map<String, Object> dtoFields = deviceBaseDTO.toMap();
//
//        for (Map.Entry<String, Object> entry : dtoFields.entrySet()) {
//            Map<String, Object> operation = new HashMap<>();
//            operation.put("op", "replace");
//            operation.put("path", "/" + entry.getKey());
//            operation.put("value", entry.getValue());
//            patchOperations.add(operation);
//        }
//        return patchOperations;
//
//    }
//
//
//    public List<Map<String, Object>> getHttpConfig(HttpConfigDTO deviceBaseDTO) {
//        Map<String, Object> mapRequest = new HashMap<>();
//        List<Map<String, Object>> patchOperations = new ArrayList<>();
//
//        Map<String, Object> dtoFields = deviceBaseDTO.toMap();
//
//        for (Map.Entry<String, Object> entry : dtoFields.entrySet()) {
//            Map<String, Object> operation = new HashMap<>();
//            operation.put("op", "replace");
//            operation.put("path", "/" + entry.getKey());
//            operation.put("value", entry.getValue());
//            patchOperations.add(operation);
//        }
//        return patchOperations;
//
//    }
//
//
//}


package com.gsnms.server.utils;


import com.gsnms.server.dto.advancePacketBroker.SetNetflowConfigDTO;
import com.gsnms.server.dto.advanceResponse.IpReassStatDTO;
import com.gsnms.server.dto.advanceResponse.actions.ActionsConfigDTO;
import com.gsnms.server.dto.advanceResponse.elag.ElagConfigDTO;
import com.gsnms.server.dto.advanceResponse.elag.ElagStatDTO;
import com.gsnms.server.dto.advanceResponse.flowRegex.FlowRegexConfigDTO;
import com.gsnms.server.dto.advanceResponse.flowRegex.FlowRegexStatDTO;
import com.gsnms.server.dto.advanceResponse.flows.*;
import com.gsnms.server.dto.advanceResponse.GreConfigDTO;
import com.gsnms.server.dto.advanceResponse.flows.NetflowConfigDTO;
import com.gsnms.server.dto.advanceResponse.flows.SflowConfigDTO;
import com.gsnms.server.dto.advanceResponse.gtpv.Gtpv2ConfigDTO;
import com.gsnms.server.dto.advanceResponse.gtpv.Gtpv2StatDTO;
import com.gsnms.server.dto.advanceResponse.http.HttpConfigDTO;
import com.gsnms.server.dto.advanceResponse.http.HttpStatDTO;
import com.gsnms.server.dto.advanceResponse.ingress.IngressConfigDTO;
import com.gsnms.server.dto.advanceResponse.ingress.IngressStatDTO;
import com.gsnms.server.dto.advanceResponse.interfaces.InterfaceConfigDTO;
import com.gsnms.server.dto.advanceResponse.sip.SipConfigDTO;
import com.gsnms.server.dto.advanceResponse.snmp.SnmpConfigDTO;
import com.gsnms.server.dto.advanceResponse.system.SystemSlotDTO;
import com.gsnms.server.dto.advanceResponse.tcp.TcpReassConfigDTO;
import com.gsnms.server.dto.advanceResponse.tcp.TcpReassStatDTO;
import org.json.JSONArray;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class MapPatchUtils {

    // Generic method to handle both NetflowConfigDTO and HttpConfigDTO
    public List<Map<String, Object>> generatePatchOperations(Map<String, Object> dtoFields) {
        System.out.println("dtoField"+dtoFields);
        List<Map<String, Object>> patchOperations = new ArrayList<>();

        for (Map.Entry<String, Object> entry : dtoFields.entrySet()) {
            Map<String, Object> operation = Map.of(
                    "op", "replace",
                    "path", "/" + entry.getKey(),
                    "value", entry.getValue()
            );
            patchOperations.add(operation);
        }
        return patchOperations;
    }


   /* private List<Map<String, Object>> createPatchOperationsAction(Map<String, Object> dtoFields) {

        System.out.println("======dtoFields======" + dtoFields);
        List<Map<String, Object>> patchOperations = new ArrayList<>();

        // Iterate through the dtoFields to process each entry
        for (Map.Entry<String, Object> entry : dtoFields.entrySet()) {
            String key = entry.getKey(); // e.g., "Sflow Sampled Ethernet Enable"
            Object value = entry.getValue();

            // Split the key using "/" as a delimiter, if necessary
            String[] splitKeys = key.split("/");

            System.out.println("splitKeys: " + key);
            System.out.println("==========value==========: " + value);

            // Only consider the second part (or the main key if no split)
            String secondPart = splitKeys.length > 1 ? splitKeys[1] : key;

            // Create an operation map with the extracted second part
            Map<String, Object> operation = new HashMap<>();
            operation.put("op", "replace");

            // The "path" is constructed with "/" followed by the second part
            operation.put("path", "/" + key);

            // Handle value type: try to parse the value to an integer if applicable
          /*  if (value instanceof String) {
                try {
                    // Try to parse the value as an integer
                    int intValue = Integer.parseInt((String) value);
                    operation.put("value", intValue); // Add the integer value
                } catch (NumberFormatException e) {
                    // If it's not a number, add it as a string
                    operation.put("value", value);
                }
            } else {*/
     /*           operation.put("value", value); // Add non-string values directly
       //     }

            // Add the operation to the patchOperations list
            patchOperations.add(operation);
        }

        return patchOperations;
    }*/



    private List<Map<String, Object>> createPatchOperationsAction(Map<String, Object> dtoFields) {

        System.out.println("======dtoFields======" + dtoFields);
        List<Map<String, Object>> patchOperations = new ArrayList<>();

        // Iterate through the dtoFields to process each entry
        for (Map.Entry<String, Object> entry : dtoFields.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();

            // Split the key using "/" as a delimiter, if necessary
            String[] splitKeys = key.split("/");

            System.out.println("splitKeys: " + key);
            System.out.println("==========value==========: " + value);

            // Only consider the second part (or the main key if no split)
            String secondPart = splitKeys.length > 1 ? splitKeys[1] : key;

            // Create an operation map with the extracted second part
            Map<String, Object> operation = new HashMap<>();
            operation.put("op", "replace");

            // The "path" is constructed with "/" followed by the full key path
            operation.put("path", "/" + key);

            // Use JSONArray for empty lists to ensure they are handled correctly in JSON
            if (value instanceof List && ((List<?>) value).isEmpty()) {
                operation.put("value", new JSONArray()); // Set an actual empty JSON array
            } else {
                operation.put("value", value); // Add other values directly
            }

            // Add the operation to the patchOperations list
            patchOperations.add(operation);
        }

        return patchOperations;
    }




    // Method for NetflowConfigDTO using the generic method
    public List<Map<String, Object>> getNetflowConfig(NetflowConfigDTO deviceBaseDTO) {
        return generatePatchOperations(deviceBaseDTO.toMap());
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


    private List<Map<String, Object>> createPatchOperation(Map<String, Object> dtoFields) {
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

    public List<Map<String, Object>> getFlowConfig(FlowConfigDTO deviceBaseDTO) {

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

    public List<Map<String, Object>> getHttpConfig(HttpConfigDTO deviceBaseDTO) {
        return generatePatchOperations(deviceBaseDTO.toMap());
    }

    // Method for Http Stat using the generic method
    public List<Map<String, Object>> getHttpStat(HttpStatDTO deviceBaseDTO) {
        return generatePatchOperations(deviceBaseDTO.toMap());
    }

    // Method for gtpv2 Config using the generic method
    public List<Map<String, Object>> getGtpv2Config(Gtpv2ConfigDTO deviceBaseDTO) {
        System.out.println("Received gtpv2 config DTO: " + deviceBaseDTO);
        return generatePatchOperations(deviceBaseDTO.toMap());
    }

    // Method for gtpv2 Stat using the generic method
    public List<Map<String, Object>> getGtpv2Stat(Gtpv2StatDTO deviceBaseDTO) {
        return generatePatchOperations(deviceBaseDTO.toMap());
    }

    // Method for sip config using the generic method
    public List<Map<String, Object>> getSipConfig(SipConfigDTO deviceBaseDTO) {
        return generatePatchOperations(deviceBaseDTO.toMap());
    }

    // Method for gre config using the generic method
    public List<Map<String, Object>> getGreConfig(GreConfigDTO deviceBaseDTO) {
        return generatePatchOperations(deviceBaseDTO.toMap());
    }

    // Method for tcp reass Config using the generic method
    public List<Map<String, Object>> getTcpReassConfig(TcpReassConfigDTO deviceBaseDTO) {
        return generatePatchOperations(deviceBaseDTO.toMap());
    }

    // Method for tcp reass Stat using the generic method
    public List<Map<String, Object>> getTcpReassStat(TcpReassStatDTO deviceBaseDTO) {
        return generatePatchOperations(deviceBaseDTO.toMap());
    }

    // Method for tcp reass Config using the generic method
    public List<Map<String, Object>> getSystemSlot(SystemSlotDTO deviceBaseDTO) {
        return generatePatchOperations(deviceBaseDTO.toMap());
    }

    private void processFields(String parentPath, Map<String, Object> fields, List<Map<String, Object>> patchOperations) {
        for (Map.Entry<String, Object> entry : fields.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();

            // Create a new path for the current key
            String currentPath = parentPath.isEmpty() ? key : parentPath + "/" + key;

            if (value instanceof Map) {
                // If the value is a map, recursively process it
                processFields(currentPath, (Map<String, Object>) value, patchOperations);
            } else {
                // If the value is not a map, add it to the patch operations
                Map<String, Object> operation = new HashMap<>();
                operation.put("op", "replace");
                operation.put("path", "/" + currentPath);
                operation.put("value", value);
                patchOperations.add(operation);
            }
        }
    }

    public List<Map<String, Object>> generatecommonPatchOperations(Map<String, Object> requestData) {
        System.out.println("requestData"+requestData);
        List<Map<String, Object>> patchOperations = new ArrayList<>();

        // Remove deviceId and isUpdate from the map as they are not part of the PATCH request
        requestData.remove("deviceId");
        requestData.remove("isUpdate");

        for (Map.Entry<String, Object> entry : requestData.entrySet()) {
            Map<String, Object> operation = Map.of(
                    "op", "replace",
                    "path", entry.getKey(),
                    "value", entry.getValue()
            );
            patchOperations.add(operation);
        }

        return patchOperations;
    }


 /*   public List<Map<String, Object>> generateCommonPatchOperations(Map<String, Object> requestData) {
        System.out.println("requestData: " + requestData);
        List<Map<String, Object>> patchOperations = new ArrayList<>();

        // Remove deviceId and isUpdate from the map as they are not part of the PATCH request
        requestData.remove("deviceId");
        requestData.remove("isUpdate");

        for (Map.Entry<String, Object> entry : requestData.entrySet()) {
            Object value = entry.getValue();

            Map<String, Object> operation;
            if (value instanceof List && ((List<?>) value).isEmpty()) {  // Check for empty list
                operation = Map.of(
                        "op", "replace",
                        "path", entry.getKey(),
                        "value", new ArrayList<>()  // Add an empty list directly
                );

            }
            else if(value==null){
                operation = Map.of(
                        "op", "replace",
                        "path", entry.getKey(),
                        "value", value  // Preserve original type (Integer, String, etc.)
                );
            }
            else {
                operation = Map.of(
                        "op", "replace",
                        "path", entry.getKey(),
                        "value", value  // Preserve original type (Integer, String, etc.)
                );
            }
            patchOperations.add(operation);
        }

        return patchOperations;
    }*/

    public List<Map<String, Object>> generateCommonPatchOperations(Map<String, Object> requestData) {
        System.out.println("requestData: " + requestData);
        List<Map<String, Object>> patchOperations = new ArrayList<>();

        // Remove deviceId and isUpdate from the map as they are not part of the PATCH request
        requestData.remove("deviceId");
        requestData.remove("isUpdate");

        for (Map.Entry<String, Object> entry : requestData.entrySet()) {
            String path = entry.getKey();
            Object value = entry.getValue();

            // Create the operation map, including "value": null if value is null
            Map<String, Object> operation = new HashMap<>();
            operation.put("op", "replace");
            operation.put("path", path);

            // Explicitly set "value": null for null values
            if (value == null) {
                operation.put("value", null);
            } else {
                operation.put("value", value);
            }

            patchOperations.add(operation);
        }

        System.out.println("Generated Patch Payload: " + patchOperations);
        return patchOperations;
    }


    public List<Map<String, Object>> getElagConfig(ElagConfigDTO deviceBaseDTO) {
        Map<String, Object> dtoFields = (Map<String, Object>) deviceBaseDTO.toMap();
        System.out.println("fieldsseeeeeee"+dtoFields);

        return createPatchOperations(dtoFields);

    }

    public List<Map<String, Object>> getElagStat(ElagStatDTO deviceBaseDTO) {
        Map<String, Object> dtoFields = (Map<String, Object>) deviceBaseDTO.toMap();
        System.out.println("fieldsseeeeeee"+dtoFields);
        return createPatchOperations(dtoFields);
    }


    public List<Map<String, Object>> getIngressConfig(IngressConfigDTO deviceBaseDTO) {
        Map<String, Object> dtoFields = (Map<String, Object>) deviceBaseDTO.toMap();
      //  return createPatchOperationsAction(dtoFields);
        return generateCommonPatchOperations(dtoFields);
     //   return createPatchOperations(dtoFields);
    }

    public List<Map<String, Object>> getInterfaceConfig(InterfaceConfigDTO deviceBaseDTO) {
        Map<String, Object> dtoFields = (Map<String, Object>) deviceBaseDTO.toMap();
        //  return createPatchOperationsAction(dtoFields);
        return generateCommonPatchOperations(dtoFields);
        //   return createPatchOperations(dtoFields);
    }


    public List<Map<String, Object>> getActionConfig(ActionsConfigDTO deviceBaseDTO) {
        // Convert DTO to Map
        Map<String, Object> dtoFields = (Map<String, Object>) deviceBaseDTO.toMap();
       // return createPatchOperationsAction(dtoFields);
            return generatePatchOperationsaction(deviceBaseDTO.toMap());
    }


    public List<Map<String, Object>> generatePatchOperationsaction(Map<String, Object> dtoFields) {
        System.out.println("dtoField"+dtoFields);
        List<Map<String, Object>> patchOperations = new ArrayList<>();

        for (Map.Entry<String, Object> entry : dtoFields.entrySet()) {
            Map<String, Object> operation = Map.of(
                    "op", "replace",
                    "path",  entry.getKey(),
                    "value", entry.getValue()
            );
            patchOperations.add(operation);
        }
        return patchOperations;
    }

    public List<Map<String, Object>> getIngressStat(IngressStatDTO deviceBaseDTO) {
        Map<String, Object> dtoFields = (Map<String, Object>) deviceBaseDTO.toMap();
        //  return createPatchOperationsAction(dtoFields);
        return generateCommonPatchOperations(dtoFields);
    }

    public List<Map<String, Object>> getNetflowStat(NetflowStatDTO deviceBaseDTO) {
        return generatePatchOperations(deviceBaseDTO.toMap());
    }

    public List<Map<String, Object>> getSflowStat(SflowStatDTO deviceBaseDTO) {
        Map<String, Object> dtoFields = (Map<String, Object>) deviceBaseDTO.toMap();
        return createPatchOperations(dtoFields);
    }

    public List<Map<String, Object>> getFlowRegexStat(FlowRegexStatDTO deviceBaseDTO) {

        System.out.println("Received SetNetflowConfigDTO: " + deviceBaseDTO);
        Map<String, Object> mapRequest = new HashMap<>();
        List<Map<String, Object>> patchOperations = new ArrayList<>();

        Map<String, Object> dtoFields = deviceBaseDTO.toMap();

        for (Map.Entry<String, Object> entry : dtoFields.entrySet()) {
            Map<String, Object> operation = new HashMap<>();
            operation.put("op", "replace");
            operation.put("path", "/" + entry.getKey());
            operation.put("value", 0);
            patchOperations.add(operation);
        }

//        mapRequest.put(patchOperations);

        return patchOperations;
    }

    // Method for snmp Config using the generic method
    public List<Map<String, Object>> getSnmpConfig(SnmpConfigDTO deviceBaseDTO) {
        return generatePatchOperations(deviceBaseDTO.toMap());
    }


}

