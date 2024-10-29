//package com.gsnms.server.dto.advanceResponse.tcpEncap;
//
//import com.fasterxml.jackson.annotation.JsonAnyGetter;
//import com.fasterxml.jackson.annotation.JsonProperty;
//import com.gsnms.server.dto.advanceResponse.ingress.IngressConfigListDTO;
//import lombok.AllArgsConstructor;
//import lombok.Data;
//import lombok.NoArgsConstructor;
//
//import java.util.HashMap;
//import java.util.Map;
//@Data
////@AllArgsConstructor
//@NoArgsConstructor
//public class TcpEncapConfigIntfDTO {
//
//    @JsonProperty(value = "Id") //this is for Dynamic interface name list
//    private Map<String, TcpEncapConfigIntfListDTO> id = new HashMap<>();
//
//    public TcpEncapConfigIntfDTO(Map<String, Object> mapIntfObj) {
//        for (Map.Entry<String, Object> entry : mapIntfObj.entrySet()) {
//            String key = entry.getKey();
//            Object value = entry.getValue();
//            if (value instanceof Map) {
//                try {
//                    @SuppressWarnings("unchecked")
//                    Map<String, Object> dynamicValue = (Map<String, Object>) value;
//
//                    TcpEncapConfigIntfListDTO interfaceDTO = new TcpEncapConfigIntfListDTO(dynamicValue);
//                    this.id.put(key, interfaceDTO);
//                } catch (ClassCastException e) {
//                    // Handle the exception or log it if the cast fails
//                    System.err.println("Failed to cast value to Map<String, Object> for key: " + key);
//                }
//            } else {
//                // Log or handle the case where value is not a Map
//                System.err.println("Unexpected value type for key: " + key);
//
//            }
//
//        }
//    }
//    @JsonAnyGetter
//    public Map<String, TcpEncapConfigIntfListDTO> getInterfaceId() {
//        return id;
//    }
//
//}



package com.gsnms.server.dto.advanceResponse.tcpEncap;

import com.fasterxml.jackson.annotation.JsonAnyGetter;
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

    private Map<String, Object> tcpencapParams = new HashMap<>();
    private Map<String, TcpEncapConfigIntfListDTO> tcpencapintf = new HashMap<>();

    public TcpEncapConfigIntfDTO(Map<String, Object> tcpencapconfigMap) {
        this.tcpencapintf = new java.util.HashMap<>();
        for (Map.Entry<String, Object> entry : tcpencapconfigMap.entrySet()) {
            this.tcpencapintf.put(entry.getKey(), new TcpEncapConfigIntfListDTO((Map<String, Object>) entry.getValue()));
        }
    }

    @JsonAnySetter
    public void setTcpipParams(String key, Object value) {
        tcpencapParams.put(key, value);
        if (value instanceof Map) {
            Map<String, Object> dynamicValue = (Map<String, Object>) value;
            TcpEncapConfigIntfListDTO interfaceDTO = new TcpEncapConfigIntfListDTO(dynamicValue);
            this.tcpencapintf.put(key, interfaceDTO);
        }
    }

    @JsonAnyGetter
    public Map<String, Object> getTcpipParams() {
        return tcpencapParams;
    }

    public Map<String, Object> toPutMap() {

        Map<String, Object> map = new HashMap<>();
        for (Map.Entry<String, TcpEncapConfigIntfListDTO> entry : tcpencapintf.entrySet()) {
            String key = entry.getKey();
            TcpEncapConfigIntfListDTO interfaceDTO = entry.getValue();
            map.put(key, interfaceDTO != null ? interfaceDTO.toMap() : null);
        }
        return map;
    }

    // toMap method to process and convert the elagParams to a map
    public Map<String, Object> toMap() {
        Map<String, Object> map = new HashMap<>();
        Map<String, Object> modifiedTcpencapParams = new HashMap<>();

        for (Map.Entry<String, Object> entry : tcpencapParams.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();

            String[] keyParts = key.split("/");
            if (keyParts.length > 1) {
                String part2 = keyParts[1];

                TcpEncapConfigIntfListDTO interfaceDTO = new TcpEncapConfigIntfListDTO();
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
