package com.gsnms.server.dto.advanceResponse.interfaces;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.dto.advanceResponse.ingress.IngressConfigListDTO;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor

public class InterfacePcapStatusListDTO {
    @JsonProperty(value = "Pcap Direction")
    private String pcap_direction;

    @JsonProperty(value = "Pcap File")
    private String pcap_file;

    @JsonProperty(value = "Pcap Path")
    private String pcap_path;

    @JsonProperty(value = "Pcap Size Left")
    private String pcap_size_left;

    @JsonProperty(value = "Pcap Switch")
    private Object pcap_switch;

    public InterfacePcapStatusListDTO(Map<String, Object> dynamicValue) {

        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.pcap_direction = dynamicValue.containsKey("pcap_direction") ? advanceCommonUtils.convertToString(dynamicValue.get("pcap_direction")) : "";
        this.pcap_file = dynamicValue.containsKey("pcap_file") ? advanceCommonUtils.convertToString(dynamicValue.get("pcap_file")) : "";
        this.pcap_path = dynamicValue.containsKey("pcap_path") ? advanceCommonUtils.convertToString(dynamicValue.get("pcap_path")) : "";
        //this.pcap_path = dynamicValue.getOrDefault("pcap_path", "0");
        this.pcap_size_left = dynamicValue.containsKey("pcap_size_left") ? advanceCommonUtils.convertToString(dynamicValue.get("pcap_size_left")) : "";
        this.pcap_switch = dynamicValue.getOrDefault("pcap_switch", "0");

    }
}
