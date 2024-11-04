package com.gsnms.server.dto.advanceResponse.snmp;

import com.fasterxml.jackson.annotation.JsonAnyGetter;
import com.fasterxml.jackson.annotation.JsonAnySetter;
import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;
@Data
@AllArgsConstructor

public class SnmpInformDTO {
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;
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

    public Map<String, Object> toPutMap() {

        Map<String, Object> map = new HashMap<>();
        for (Map.Entry<String, SnmpInformListDTO> entry : informs.entrySet()) {
            String key = entry.getKey();
            SnmpInformListDTO interfaceDTO = entry.getValue();
            map.put(key, interfaceDTO != null ? interfaceDTO.toMap() : null);
        }
        return map;
    }
}

