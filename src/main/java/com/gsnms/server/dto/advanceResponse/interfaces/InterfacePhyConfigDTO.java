package com.gsnms.server.dto.advanceResponse.interfaces;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class InterfacePhyConfigDTO {

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    @JsonProperty(value = "Interface Id")
    private Map<String, InterfacePhyConfigListDTO> phyconfig = new HashMap<>();

    public InterfacePhyConfigDTO(Map<String, Object> interfaceMap) {
        this.phyconfig = new HashMap<>();
        for (Map.Entry<String, Object> entry : interfaceMap.entrySet()) {
            if (entry.getValue() instanceof Map) {
                InterfacePhyConfigListDTO dto = new InterfacePhyConfigListDTO((Map<String, Object>) entry.getValue());
                this.phyconfig.put(entry.getKey(), dto);
            }
        }
    }

    public Map<String, Object> toPutMap() {
        Map<String, Object> map = new HashMap<>();
        for (Map.Entry<String, InterfacePhyConfigListDTO> entry : phyconfig.entrySet()) {
            String key = entry.getKey();
            InterfacePhyConfigListDTO interfaceDTO = entry.getValue();
            map.put(key, interfaceDTO != null ? interfaceDTO.toMap() : null);
        }
        return map;
    }

    public Map<String, Object> toMap() {
        Map<String, Object> map = new HashMap<>();
        for (Map.Entry<String, InterfacePhyConfigListDTO> entry : phyconfig.entrySet()) {
            String key = entry.getKey();
            map.put(key, entry.getValue().toMap());
        }
        return map;
    }
}