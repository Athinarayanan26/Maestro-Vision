//package com.gsnms.server.dto.advanceResponse.tcpEncap;
//
//import com.fasterxml.jackson.annotation.JsonAnyGetter;
//import com.fasterxml.jackson.annotation.JsonProperty;
//import com.gsnms.server.dto.advanceResponse.ingress.IngressConfigListDTO;
//import lombok.Data;
//import lombok.NoArgsConstructor;
//
//import java.util.HashMap;
//import java.util.Map;
//@Data
////@AllArgsConstructor
//@NoArgsConstructor
//public class TcpEncapStatIntfDTO {
//
//
//    @JsonProperty(value = "Id") //this is for Dynamic interface name list
//    private Map<String, TcpEncapStatIntfListDTO> id = new HashMap<>();
//
//    public TcpEncapStatIntfDTO(Map<String, Object> mapIntfObj) {
//        for (Map.Entry<String, Object> entry : mapIntfObj.entrySet()) {
//            String key = entry.getKey();
//            Object value = entry.getValue();
//            if (value instanceof Map) {
//                try {
//                    @SuppressWarnings("unchecked")
//                    Map<String, Object> dynamicValue = (Map<String, Object>) value;
//
//                    TcpEncapStatIntfListDTO interfaceDTO = new TcpEncapStatIntfListDTO(dynamicValue);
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
//    public Map<String, TcpEncapStatIntfListDTO> getInterfaceId() {
//        return id;
//    }
//
//}




//package com.gsnms.server.dto.advanceResponse.tcpEncap;
//
//import com.fasterxml.jackson.annotation.JsonAnyGetter;
//import com.fasterxml.jackson.annotation.JsonProperty;
//import lombok.Data;
//import lombok.NoArgsConstructor;
//
//import java.util.HashMap;
//import java.util.Map;
//
//@Data
//@NoArgsConstructor
//public class TcpEncapStatIntfDTO {
//
//    @JsonProperty(value = "Id") // For dynamic interface name list
//    private Map<String, TcpEncapStatIntfListDTO> id = new HashMap<>();
//
//    public TcpEncapStatIntfDTO(Map<String, Object> mapIntfObj) {
//        for (Map.Entry<String, Object> entry : mapIntfObj.entrySet()) {
//            String key = entry.getKey();
//            Object value = entry.getValue();
//
//            if (value instanceof Map<?, ?>) {
//                Map<String, Object> dynamicValue = (Map<String, Object>) value;
//                TcpEncapStatIntfListDTO interfaceDTO = new TcpEncapStatIntfListDTO(dynamicValue);
//                this.id.put(key, interfaceDTO);
//            } else {
//                // Log unexpected types for debugging or auditing purposes
//                System.err.println("Unexpected value type for key: " + key + ". Expected Map, found: " + value.getClass().getSimpleName());
//            }
//        }
//    }
//
//    @JsonAnyGetter
//    public Map<String, TcpEncapStatIntfListDTO> getInterfaceId() {
//        return id;
//    }
//}




//package com.gsnms.server.dto.advanceResponse.tcpEncap;

//import com.fasterxml.jackson.annotation.JsonAnyGetter;
//import com.fasterxml.jackson.annotation.JsonAnySetter;
//import com.fasterxml.jackson.annotation.JsonInclude;
//import com.fasterxml.jackson.annotation.JsonProperty;
//import lombok.Data;
//import lombok.NoArgsConstructor;
//
//import java.util.HashMap;
//import java.util.Map;
//
//@Data
//@NoArgsConstructor
//public class TcpEncapStatIntfDTO {
//
//    @JsonProperty(value = "Id") // For dynamic interface name list
//    private Map<String, TcpEncapStatIntfListDTO> id = new HashMap<>();
//
//    public TcpEncapStatIntfDTO(Map<String, Object> mapIntfObj) {
//        for (Map.Entry<String, Object> entry : mapIntfObj.entrySet()) {
//            if (entry.getValue() instanceof Map) {
//                Map<String, Object> dynamicValue = (Map<String, Object>) entry.getValue();
//                TcpEncapStatIntfListDTO interfaceDTO = new TcpEncapStatIntfListDTO(dynamicValue);
//                this.id.put(entry.getKey(), interfaceDTO);
//            } else {
//                System.err.println("Unexpected value type for key: " + entry.getKey() + ". Expected Map, found: " + entry.getValue().getClass().getSimpleName());
//            }
//        }
//    }
//
//    @JsonAnyGetter
//    public Map<String, TcpEncapStatIntfListDTO> getInterfaceId() {
//        return id;
//    }
//}
//
//




package com.gsnms.server.dto.advanceResponse.tcpEncap;

import com.fasterxml.jackson.annotation.JsonAnyGetter;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Data
@NoArgsConstructor
public class TcpEncapStatIntfDTO {

    @JsonProperty(value = "Id") // This is for Dynamic interface name list
    private Map<String, List<TcpEncapStatIntfListDTO>> id = new HashMap<>();

    public TcpEncapStatIntfDTO(Map<String, Object> mapIntfObj) {
        System.out.println("Incoming Map: " + mapIntfObj);

        for (Map.Entry<String, Object> entry : mapIntfObj.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            System.out.println("Processing entry - Key: " + key + ", Value: " + value);

            if (value instanceof List) {
                List<TcpEncapStatIntfListDTO> list = convertToDTOList((List<?>) value);
                this.id.put(key, list);
            } else if (value instanceof Map) {
                List<TcpEncapStatIntfListDTO> list = new ArrayList<>();
                list.add(new TcpEncapStatIntfListDTO((Map<String, Object>) value));
                this.id.put(key, list);
            } else {
                System.err.println("Unexpected value type for key: " + key + ". Expected List or Map, but found: " + (value != null ? value.getClass().getName() : "null"));
            }
        }

        // Debug statement to check the populated id map
        System.out.println("Populated Id Map: " + this.id);
    }

    // Converts a list of items to a list of TcpEncapStatIntfListDTO if items are maps
    private List<TcpEncapStatIntfListDTO> convertToDTOList(List<?> items) {
        List<TcpEncapStatIntfListDTO> list = new ArrayList<>();
        for (Object item : items) {
            if (item instanceof Map) {
                System.out.println("Converting item to TcpEncapStatIntfListDTO: " + item);
                list.add(new TcpEncapStatIntfListDTO((Map<String, Object>) item));
            } else {
                System.err.println("Unexpected list item type. Expected Map, but found: " + (item != null ? item.getClass().getName() : "null"));
            }
        }
        return list;
    }

    @JsonAnyGetter
    public Map<String, List<TcpEncapStatIntfListDTO>> getInterfaceId() {
        return id;
    }
}

