package com.gsnms.server.dto.advanceResponse;

import com.fasterxml.jackson.annotation.JsonAnySetter;
import lombok.AllArgsConstructor;
import lombok.Data;
import org.json.JSONObject;

import java.util.HashMap;
import java.util.Map;

@Data
@AllArgsConstructor


public class SflowConfigDTO {
    private Map<String, SflowConfigInterfaceDTO> interfaceId = new HashMap<>();

    private int version;
    private int sflow_enable;
    private int sflow_flow_drop_enable;
    private String src_ip;
    private String dst_ip;
    private int src_port;
    private int dst_port;
    private String smac;
    private String dmac;


    public SflowConfigDTO() {
    }

//    public SflowConfigDTO(JSONObject jsonObject) {
//        this.version = jsonObject.optInt("version", 0);
//        this.sflow_enable = jsonObject.optInt("sflow_enable", 0);
//        this.sflow_flow_drop_enable = jsonObject.optInt("sflow_flow_drop_enable", 0);
//        this.src_ip = jsonObject.optString("src_ip", "");
//        this.dst_ip = jsonObject.optString("dst_ip", "");
//        this.src_port = jsonObject.optInt("src_port", 0);
//        this.dst_port = jsonObject.optInt("dst_port", 0);
//        this.smac = jsonObject.optString("smac", "");
//        this.dmac = jsonObject.optString("dmac", "");
//
//
//    }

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