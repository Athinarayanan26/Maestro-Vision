package com.gsnms.server.dto.advanceResponse.snmp;

import com.fasterxml.jackson.annotation.JsonAnyGetter;
import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.Map;

public class SnmpTrapsDTO {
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

    // No setter needed if only getting data
}
