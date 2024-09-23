package com.gsnms.server.dto.advanceResponse.snmp;

import com.fasterxml.jackson.annotation.JsonAnyGetter;
import com.fasterxml.jackson.annotation.JsonAnySetter;
import com.fasterxml.jackson.annotation.JsonInclude;

import java.util.HashMap;
import java.util.Map;

@JsonInclude(JsonInclude.Include.NON_NULL) // Exclude null fields from the output
public class SnmpInformDTO {
    private Map<String, SnmpInformListDTO> informs = new HashMap<>();

    public SnmpInformDTO() {
        // Default constructor needed for deserialization
    }

    public SnmpInformDTO(Map<String, Object> informsMap) {
        for (Map.Entry<String, Object> entry : informsMap.entrySet()) {
            this.informs.put(entry.getKey(), new SnmpInformListDTO((Map<String, Object>) entry.getValue()));
        }
    }

    @JsonAnyGetter
    public Map<String, SnmpInformListDTO> getInforms() {
        return informs;
    }

    @JsonAnySetter
    public void setInforms(Map<String, SnmpInformListDTO> informs) {
        this.informs = informs;
    }
}
