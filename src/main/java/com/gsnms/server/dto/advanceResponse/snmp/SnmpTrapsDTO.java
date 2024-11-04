package com.gsnms.server.dto.advanceResponse.snmp;

import com.fasterxml.jackson.annotation.JsonAnyGetter;
import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor

public class SnmpTrapsDTO {
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;
    private Map<String, SnmpTrapListDTO> traps;

    public SnmpTrapsDTO(Map<String, Object> trapsMap) {
        this.traps = new java.util.HashMap<>();
        for (Map.Entry<String, Object> entry : trapsMap.entrySet()) {
            this.traps.put(entry.getKey(), new SnmpTrapListDTO((Map<String, Object>) entry.getValue()));
        }
    }

    @JsonAnyGetter
    public Map<String, SnmpTrapListDTO> getTraps() {
        return traps;
    }

    public Map<String, Object> toPutMap() {

        Map<String, Object> map = new HashMap<>();
        for (Map.Entry<String, SnmpTrapListDTO> entry : traps.entrySet()) {
            String key = entry.getKey();
            SnmpTrapListDTO interfaceDTO = entry.getValue();
            map.put(key, interfaceDTO != null ? interfaceDTO.toMap() : null);
        }
        return map;
    }
}
