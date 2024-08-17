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
    @JsonProperty(value = "Interface Id")
    private Map<String, SflowConfigInterfaceDTO> interfaceId = new HashMap<>();

    @JsonProperty(value = "Version")
    private String version;

    @JsonProperty(value = "Sflow Enable")
    private String sflow_enable;

    @JsonProperty(value = "Sflow Flow Drop Enable")
    private String sflow_flow_drop_enable;

    @JsonProperty(value = "Source IP")
    private String src_ip;

    @JsonProperty(value = "Destination IP")
    private String dst_ip;

    @JsonProperty(value = "Source Port")
    private String src_port;

    @JsonProperty(value = "Destination Port")
    private String dst_port;

    @JsonProperty(value = "Source MAC")
    private String smac;

    @JsonProperty(value = "Destination MAC")
    private String dmac;


    public SflowConfigDTO(Map<String, Object> sflowMap) {
        this.version = sflowMap.containsKey("version") ? convertToString(sflowMap.get("version")) : "";
        this.sflow_enable = sflowMap.containsKey("sflow_enable") ? convertToString(sflowMap.get("sflow_enable")) : "";
        this.sflow_flow_drop_enable = sflowMap.containsKey("sflow_flow_drop_enable") ? convertToString(sflowMap.get("sflow_flow_drop_enable")) : "";
        this.src_ip = sflowMap.containsKey("src_ip") ? convertToString(sflowMap.get("src_ip")) : "";
        this.dst_ip = sflowMap.containsKey("dst_ip") ? convertToString(sflowMap.get("dst_ip")) : "";
        this.src_port = sflowMap.containsKey("src_port") ? convertToString(sflowMap.get("src_port")) : "";
        this.dst_port = sflowMap.containsKey("dst_port") ? convertToString(sflowMap.get("dst_port")) : "";
        this.smac = sflowMap.containsKey("smac") ? convertToString(sflowMap.get("smac")) : "";
        this.dmac = sflowMap.containsKey("dmac") ? convertToString(sflowMap.get("dmac")) : "";

//        Set<String> keys = sflowMap.keySet();
//        System.out.println("Key of sflowSET: " + keys);
//
//
//        Set<String> interfaceKeys = interfaceId.keySet();
//        System.out.println("Key of sflowSET interface: " + interfaceKeys);

        for (Map.Entry<String, Object> entry : sflowMap.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();

            if (!"version".equals(key) && !"sflow_enable".equals(key) && !"sflow_flow_drop_enable".equals(key) &&
                    !"src_ip".equals(key) && !"dst_ip".equals(key) && !"src_port".equals(key) && !"dst_port".equals(key) &&
                    !"smac".equals(key) && !"dmac".equals(key)) {

                if (value instanceof Map) {
                    @SuppressWarnings("unchecked")
                    Map<String, Object> valueMap = (Map<String, Object>) value;

                    SflowConfigInterfaceDTO interfaceDTO = new SflowConfigInterfaceDTO(valueMap);
                    this.interfaceId.put(key, interfaceDTO);
                }
            }
        }


    }


    private String convertToString(Object value) {
        if (value instanceof String) {
            return (String) value;
        } else if (value instanceof Long) {
            return String.valueOf(value);
        } else if (value != null) {
            return value.toString();
        } else {
            return "";
        }
    }

//    public Map<String, SflowConfigInterfaceDTO> getInterfaceId() {
//        return interfaceId;
//    }
//
//    public void setInterfaceId(Map<String, SflowConfigInterfaceDTO> ports) {
//        this.interfaceId = ports;
//    }
//
//    @JsonAnySetter
//    public void setInterfaceId(String key, SflowConfigInterfaceDTO value) {
//        this.interfaceId.put(key, value);
//    }

}