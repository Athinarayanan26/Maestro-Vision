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

import com.gsnms.server.dto.advanceResponse.GreConfigDTO;
import com.gsnms.server.dto.advanceResponse.flows.NetflowConfigDTO;
import com.gsnms.server.dto.advanceResponse.flows.SflowConfigDTO;
import com.gsnms.server.dto.advanceResponse.gtpv.Gtpv2ConfigDTO;
import com.gsnms.server.dto.advanceResponse.gtpv.Gtpv2StatDTO;
import com.gsnms.server.dto.advanceResponse.http.HttpConfigDTO;
import com.gsnms.server.dto.advanceResponse.http.HttpStatDTO;
import com.gsnms.server.dto.advanceResponse.sip.SipConfigDTO;
import com.gsnms.server.dto.advanceResponse.system.SystemSlotDTO;
import com.gsnms.server.dto.advanceResponse.tcp.TcpReassConfigDTO;
import com.gsnms.server.dto.advanceResponse.tcp.TcpReassStatDTO;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class MapPatchUtils {

    // Generic method to handle both NetflowConfigDTO and HttpConfigDTO
    private List<Map<String, Object>> generatePatchOperations(Map<String, Object> dtoFields) {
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

    // Method for NetflowConfigDTO using the generic method
    public List<Map<String, Object>> getNetflowConfig(NetflowConfigDTO deviceBaseDTO) {
        return generatePatchOperations(deviceBaseDTO.toMap());
    }

    // Method for HttpConfigDTO using the generic method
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
}

