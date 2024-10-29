package com.gsnms.server.dto.advanceResponse.tcpEncap;

import com.fasterxml.jackson.annotation.JsonAnySetter;
import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Data
@NoArgsConstructor
public class TcpEncapConfigServerDTO {

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    private Map<String, List<TcpEncapConfigServerListDTO>> tcpencapserver = new HashMap<>();

    public TcpEncapConfigServerDTO(Map<String, Object> tcpencapconfigMap) {
        System.out.println("Incoming Map: " + tcpencapconfigMap);
        this.tcpencapserver = new HashMap<>();
        for (Map.Entry<String, Object> entry : tcpencapconfigMap.entrySet()) {
            if (entry.getValue() instanceof List) {
                List<TcpEncapConfigServerListDTO> list = convertToDTOList((List<?>) entry.getValue());
                this.tcpencapserver.put(entry.getKey(), list);
            }
        }
    }

    @JsonAnySetter
    public void setTcpipParams(String key, Object value) {
        if (value instanceof List) {
            List<TcpEncapConfigServerListDTO> list = convertToDTOList((List<?>) value);
            this.tcpencapserver.put(key, list);
        }
    }

    public Map<String, Object> toPutMap() {
        Map<String, Object> map = new HashMap<>();
        for (Map.Entry<String, List<TcpEncapConfigServerListDTO>> entry : tcpencapserver.entrySet()) {
            String key = entry.getKey();
            List<Map<String, Object>> interfaceDTOs = new ArrayList<>();
            for (TcpEncapConfigServerListDTO interfaceDTO : entry.getValue()) {
                interfaceDTOs.add(interfaceDTO.toMap());
            }
            map.put(key, interfaceDTOs);
        }
        return map;
    }

    // Converts a list of items to a list of TcpEncapConfigServerListDTO if items are maps
    private List<TcpEncapConfigServerListDTO> convertToDTOList(List<?> items) {
        List<TcpEncapConfigServerListDTO> list = new ArrayList<>();
        for (Object item : items) {
            if (item instanceof Map) {
                list.add(new TcpEncapConfigServerListDTO((Map<String, Object>) item));
            }
        }
        return list;
    }

    public Map<String, Object> toMap() {
        Map<String, Object> map = new HashMap<>();
        for (Map.Entry<String, List<TcpEncapConfigServerListDTO>> entry : tcpencapserver.entrySet()) {
            String key = entry.getKey();
            List<Map<String, Object>> interfaceDTOs = new ArrayList<>();
            for (TcpEncapConfigServerListDTO interfaceDTO : entry.getValue()) {
                interfaceDTOs.add(interfaceDTO.toMap());
            }
            map.put(key, interfaceDTOs);
        }
        return map;
    }
}



