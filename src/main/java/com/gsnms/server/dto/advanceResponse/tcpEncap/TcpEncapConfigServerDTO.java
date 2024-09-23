package com.gsnms.server.dto.advanceResponse.tcpEncap;

import com.fasterxml.jackson.annotation.JsonAnyGetter;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.dto.advanceResponse.hwDpdk.HwDpdkStatListDTO;
import com.gsnms.server.dto.advanceResponse.ingress.IngressConfigListDTO;
import com.gsnms.server.dto.advanceResponse.license.LicenseProductDTO;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class TcpEncapConfigServerDTO {

    @JsonProperty(value = "Id") //this is for Dynamic interface name list
    private Map<String, TcpEncapConfigServerListDTO> id = new HashMap<>();

    public TcpEncapConfigServerDTO(Map<String, Object> mapIntfObj) {
        for (Map.Entry<String, Object> entry : mapIntfObj.entrySet()) {
            Integer key = Integer.valueOf(entry.getKey()); // Convert the key from String to Integer
            List<Map<String, Object>> rawList = (List<Map<String, Object>>) entry.getValue(); // Cast value to List of Maps

            List<TcpEncapConfigServerListDTO> serverConfigList = new ArrayList<>();

            TcpEncapConfigServerListDTO interfaceDTO = null;
            for (Map<String, Object> rawConfig : rawList) {
                interfaceDTO = new TcpEncapConfigServerListDTO(rawConfig);

            }
            this.id.put(String.valueOf(key), interfaceDTO);
        }
    }
    @JsonAnyGetter
    public Map<String, TcpEncapConfigServerListDTO> getInterfaceId() {
        return id;
    }


}
