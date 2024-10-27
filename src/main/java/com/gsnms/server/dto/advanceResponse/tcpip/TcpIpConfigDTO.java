//package com.gsnms.server.dto.advanceResponse.tcpip;
//
//import com.fasterxml.jackson.annotation.JsonAnyGetter;
//import com.fasterxml.jackson.annotation.JsonInclude;
//import com.fasterxml.jackson.annotation.JsonProperty;
//import com.gsnms.server.dto.advanceResponse.hwDpdk.HwDpdkStatListDTO;
//import com.gsnms.server.dto.advanceResponse.ingress.IngressConfigListDTO;
//import com.gsnms.server.utils.AdvanceCommonUtils;
//import lombok.AllArgsConstructor;
//import lombok.Data;
//import lombok.NoArgsConstructor;
//
//import java.util.HashMap;
//import java.util.Map;
//
//@Data
////@AllArgsConstructor
//@NoArgsConstructor
//public class TcpIpConfigDTO {
//    @JsonInclude(JsonInclude.Include.NON_NULL)
//    private String deviceId;
//    @JsonInclude(JsonInclude.Include.NON_NULL)
//    private Boolean isUpdate;
//
//    @JsonProperty(value = "Id") //this is for Dynamic interface name list
//    private Map<String, TcpIpConfigListDTO> id = new HashMap<>();
//
//    public TcpIpConfigDTO(Map<String, Object> mapIntfObj) {
//        for (Map.Entry<String, Object> entry : mapIntfObj.entrySet()) {
//            String key = entry.getKey();
//            Object value = entry.getValue();
//            if (value instanceof Map) {
//                try {
//                    @SuppressWarnings("unchecked")
//                    Map<String, Object> dynamicValue = (Map<String, Object>) value;
//
//                    TcpIpConfigListDTO interfaceDTO = new TcpIpConfigListDTO(dynamicValue);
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
//
//    @JsonAnyGetter
//    public Map<String, TcpIpConfigListDTO> getInterfaceId() {
//        return id;
//    }
//
//}



package com.gsnms.server.dto.advanceResponse.tcpip;

import com.fasterxml.jackson.annotation.JsonAnyGetter;
import com.fasterxml.jackson.annotation.JsonAnySetter;
import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@Data
@NoArgsConstructor
public class TcpIpConfigDTO {

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    private Map<String, Object> tcpipParams = new HashMap<>();
    private Map<String, TcpIpConfigListDTO> tcpip = new HashMap<>();

    public TcpIpConfigDTO(Map<String, Object> trapsMap) {
        this.tcpip = new java.util.HashMap<>();
        for (Map.Entry<String, Object> entry : trapsMap.entrySet()) {
            this.tcpip.put(entry.getKey(), new TcpIpConfigListDTO((Map<String, Object>) entry.getValue()));
        }
    }

    @JsonAnySetter
    public void setTcpipParams(String key, Object value) {
        tcpipParams.put(key, value);
        // Populate interfaceId based on received parameters
        if (value instanceof Map) {
            Map<String, Object> dynamicValue = (Map<String, Object>) value;
            TcpIpConfigListDTO interfaceDTO = new TcpIpConfigListDTO(dynamicValue);
            this.tcpip.put(key, interfaceDTO);
        }
    }

    @JsonAnyGetter
    public Map<String, Object> getTcpipParams() {
        return tcpipParams;
    }

    public Map<String, Object> toPutMap() {

        Map<String, Object> map = new HashMap<>();
        for (Map.Entry<String, TcpIpConfigListDTO> entry : tcpip.entrySet()) {
            String key = entry.getKey();
            TcpIpConfigListDTO interfaceDTO = entry.getValue();
            map.put(key, interfaceDTO != null ? interfaceDTO.toMap() : null);
        }
        return map;
    }

    // toMap method to process and convert the elagParams to a map
    public Map<String, Object> toMap() {
        Map<String, Object> map = new HashMap<>();
        Map<String, Object> modifiedTcpipParams = new HashMap<>();

        for (Map.Entry<String, Object> entry : tcpipParams.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();

            String[] keyParts = key.split("/");
            if (keyParts.length > 1) {
                String part2 = keyParts[1];

                TcpIpConfigListDTO interfaceDTO = new TcpIpConfigListDTO();
                Map<String, Object> dynamicAttributes = new HashMap<>();
                dynamicAttributes.put(part2, value);

                Map<String, Object> combMap = interfaceDTO.setSimpleValue(dynamicAttributes);
                modifiedTcpipParams.putAll(combMap);
            } else {
                modifiedTcpipParams.put(key, value);
            }
        }
        map.putAll(modifiedTcpipParams);
        return map;
    }
}
