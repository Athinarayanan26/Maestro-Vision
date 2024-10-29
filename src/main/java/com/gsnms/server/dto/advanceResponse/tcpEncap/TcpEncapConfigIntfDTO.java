package com.gsnms.server.dto.advanceResponse.tcpEncap;

import com.fasterxml.jackson.annotation.JsonAnySetter;
import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@Data
@NoArgsConstructor
public class TcpEncapConfigIntfDTO {

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    private Map<String, TcpEncapConfigIntfListDTO> tcpencapintf = new HashMap<>();

    public TcpEncapConfigIntfDTO(Map<String, Object> tcpencapconfigMap) {
        System.out.println("Incoming Map: " + tcpencapconfigMap);
        this.tcpencapintf = new HashMap<>();
        for (Map.Entry<String, Object> entry : tcpencapconfigMap.entrySet()) {
            if (entry.getValue() instanceof Map) {
                TcpEncapConfigIntfListDTO dto = new TcpEncapConfigIntfListDTO((Map<String, Object>) entry.getValue());
                this.tcpencapintf.put(entry.getKey(), dto);
            }
        }
    }

    @JsonAnySetter
    public void setTcpipParams(String key, Object value) {
        if (value instanceof Map) {
            TcpEncapConfigIntfListDTO dto = new TcpEncapConfigIntfListDTO((Map<String, Object>) value);
            this.tcpencapintf.put(key, dto);
        }
    }

    public Map<String, Object> toPutMap() {
        Map<String, Object> map = new HashMap<>();
        for (Map.Entry<String, TcpEncapConfigIntfListDTO> entry : tcpencapintf.entrySet()) {
            String key = entry.getKey();
            map.put(key, entry.getValue().toMap());
        }
        return map;
    }

    public Map<String, Object> toMap() {
        Map<String, Object> map = new HashMap<>();
        for (Map.Entry<String, TcpEncapConfigIntfListDTO> entry : tcpencapintf.entrySet()) {
            String key = entry.getKey();
            map.put(key, entry.getValue().toMap());
        }
        return map;
    }
}


