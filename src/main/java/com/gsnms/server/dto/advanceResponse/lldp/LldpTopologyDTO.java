package com.gsnms.server.dto.advanceResponse.lldp;

import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Data
@NoArgsConstructor

public class LldpTopologyDTO {
    private String deviceId;
    private String systemName;
    private String version;
    private String systemModel;
    private List<LldpListDTO> lldp = new ArrayList<>();

    public LldpTopologyDTO(String deviceId, String systemModel, String systemName, String version, Map<String, Object> stringObjectMap) {
        this.deviceId = deviceId;
        this.systemModel = systemModel;
        this.systemName = systemName;
        this.version = version;

        for (Map.Entry<String, Object> entry : stringObjectMap.entrySet()) {
            String key = entry.getKey();
            String replacedKey = key.replaceFirst("^X", "Ethernet");
            Object value = entry.getValue();
            if (value instanceof Map) {
                try {
                    @SuppressWarnings("unchecked")
                    Map<String, Object> dynamicValue = (Map<String, Object>) value;
                    if (!dynamicValue.isEmpty()) {
                        LldpListDTO lldpListDTO = new LldpListDTO(replacedKey, dynamicValue);
                        this.lldp.add(lldpListDTO);
                    }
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
}
