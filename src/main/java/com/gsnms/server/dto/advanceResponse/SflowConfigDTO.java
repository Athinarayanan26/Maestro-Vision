package com.gsnms.server.dto.advanceResponse;

import com.fasterxml.jackson.annotation.JsonAnySetter;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;

import java.util.HashMap;
import java.util.Map;

@Data
@AllArgsConstructor


public class SflowConfigDTO {

    private Map<String, SflowConfigInterfaceDTO> interfaceId = new HashMap<>();

    private String version;

    private String sflow_enable;

    private String sflow_flow_drop_enable;

    private String src_ip;

    private String dst_ip;

    private String src_port;

    private String dst_port;

    private String smac;

    private String dmac;

    public SflowConfigDTO() {


    }

    public SflowConfigDTO(SflowConfigDTO sflowConfigDTO) {
        String Version = sflowConfigDTO.getVersion();
//        String Destination mac = sflowConfigDTO.getDmac();
    }

    public Map<String, SflowConfigInterfaceDTO> getInterfaceId() {
        return interfaceId;
    }

    public void setInterfaceId(Map<String, SflowConfigInterfaceDTO> ports) {
        this.interfaceId = ports;
    }

    @JsonAnySetter
    public void setInterfaceId(String key, SflowConfigInterfaceDTO value) {
        this.interfaceId.put(key, value);
    }

}