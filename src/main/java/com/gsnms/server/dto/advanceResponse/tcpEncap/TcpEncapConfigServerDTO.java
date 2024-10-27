package com.gsnms.server.dto.advanceResponse.tcpEncap;

import com.fasterxml.jackson.annotation.JsonAnyGetter;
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

    private Map<String, Object> tcpencapParams = new HashMap<>();
    private Map<String, List<TcpEncapConfigServerListDTO>> tcpencapserver = new HashMap<>();

    public TcpEncapConfigServerDTO(Map<String, Object> tcpencapconfigMap) {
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
        tcpencapParams.put(key, value);
        if (value instanceof List) {
            List<TcpEncapConfigServerListDTO> list = convertToDTOList((List<?>) value);
            this.tcpencapserver.put(key, list);
        }
    }

    @JsonAnyGetter
    public Map<String, Object> getTcpipParams() {
        return tcpencapParams;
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

    // toMap method to process and convert the tcpencapParams to a map
    public Map<String, Object> toMap() {
        Map<String, Object> map = new HashMap<>();
        Map<String, Object> modifiedTcpencapParams = new HashMap<>();

        for (Map.Entry<String, Object> entry : tcpencapParams.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();

            String[] keyParts = key.split("/");
            if (keyParts.length > 1) {
                String part2 = keyParts[1];

                TcpEncapConfigServerListDTO interfaceDTO = new TcpEncapConfigServerListDTO();
                Map<String, Object> dynamicAttributes = new HashMap<>();
                dynamicAttributes.put(part2, value);

                Map<String, Object> combMap = interfaceDTO.setSimpleValue(dynamicAttributes);
                modifiedTcpencapParams.putAll(combMap);
            } else {
                modifiedTcpencapParams.put(key, value);
            }
        }
        map.putAll(modifiedTcpencapParams);
        return map;
    }
}



