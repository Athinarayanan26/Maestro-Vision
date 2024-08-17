package com.gsnms.server.dto.advanceResponse;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SflowConfigNamesDTO {

    private String Version;

//    private String sflow_enable;
//
//    private String sflow_flow_drop_enable;
//
//    private String src_ip;
//
//    private String dst_ip;
//
//    private String src_port;
//
//    private String dst_port;
//
//    private String smac;
    @JsonProperty(value = "Destination Mac")
    private String dmac;


    public SflowConfigNamesDTO(SflowConfigDTO sflowConfigDTO) {
        this.Version = sflowConfigDTO.getVersion();
        this.dmac = sflowConfigDTO.getDmac();
    }
}
