package com.gsnms.server.dto.advanceResponse.snmp;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SnmpUsmUserDTO {

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    private Map<String, SnmpUsmUserListDTO> user = new HashMap<>();

    public SnmpUsmUserDTO(Map<String, Object> usmuserMap) {
        this.user = new HashMap<>();
        for (Map.Entry<String, Object> entry : usmuserMap.entrySet()) {
            this.user.put(entry.getKey(), new SnmpUsmUserListDTO((Map<String, Object>) entry.getValue()));
        }
    }

    public Map<String, Object> toPutMap() {
        Map<String, Object> map = new HashMap<>();
        for (Map.Entry<String, SnmpUsmUserListDTO> entry : user.entrySet()) {
            String key = entry.getKey();
            SnmpUsmUserListDTO interfaceDTO = entry.getValue();
            map.put(key, interfaceDTO != null ? interfaceDTO.toMap() : null);
        }
        return map;
    }
}
