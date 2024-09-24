package com.gsnms.server.utils;

import com.gsnms.server.dto.advancePacketBroker.SetNetflowConfigDTO;
import com.gsnms.server.dto.advanceResponse.flows.NetflowConfigDTO;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
@Service
public class MapPatchUtils {
    public List<Map<String, Object>> getNetflowConfig(SetNetflowConfigDTO deviceBaseDTO) {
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


}
