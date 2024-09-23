package com.gsnms.server.dto.advanceResponse.tcpEncap;

import com.fasterxml.jackson.annotation.JsonAnyGetter;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.dto.advanceResponse.ingress.IngressConfigListDTO;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;
@Data
//@AllArgsConstructor
@NoArgsConstructor
public class TcpEncapStatIntfDTO {


    @JsonProperty(value = "Id") //this is for Dynamic interface name list
    private Map<String, TcpEncapStatIntfListDTO> id = new HashMap<>();

    public TcpEncapStatIntfDTO(Map<String, Object> mapIntfObj) {
        for (Map.Entry<String, Object> entry : mapIntfObj.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();
            if (value instanceof Map) {
                try {
                    @SuppressWarnings("unchecked")
                    Map<String, Object> dynamicValue = (Map<String, Object>) value;

                    TcpEncapStatIntfListDTO interfaceDTO = new TcpEncapStatIntfListDTO(dynamicValue);
                    this.id.put(key, interfaceDTO);
                } catch (ClassCastException e) {
                    // Handle the exception or log it if the cast fails
                    System.err.println("Failed to cast value to Map<String, Object> for key: " + key);
                }
            } else {
                // Log or handle the case where value is not a Map
                System.err.println("Unexpected value type for key: " + key);

            }

        }
    }

    @JsonAnyGetter
    public Map<String, TcpEncapStatIntfListDTO> getInterfaceId() {
        return id;
    }

}
