package com.gsnms.server.dto.advanceResponse.flows;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.HashMap;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor

public class
SflowConfigDTO {

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    @JsonProperty(value = "Interface Id")
    private Map<String, SflowConfigInterfaceDTO> interfaceId = new HashMap<>();

    @JsonProperty(value = "Version")
    private String version;

    @JsonProperty(value = "Sflow Enable")
    private Object sflow_enable;

    @JsonProperty(value = "Sflow Flow Drop Enable")
    private Object sflow_flow_drop_enable;

    @JsonProperty(value = "Source IP")
    private String src_ip;

    @JsonProperty(value = "Dst IP")
    private String dst_ip;

    @JsonProperty(value = "Src Port")
    private Object src_port;

    @JsonProperty(value = "Destination Port")
    private Object dst_port;

    @JsonProperty(value = "Source MAC")
    private String smac;

    @JsonProperty(value = "Destination MAC")
    private String dmac;

    public SflowConfigDTO(Map<String, Object> sflowMap) { //default value done
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();

        this.version = sflowMap.containsKey("version") ? advanceCommonUtils.convertToString(sflowMap.get("version")) : "";
        this.sflow_enable = sflowMap.getOrDefault("sflow_enable", "0");
        this.sflow_flow_drop_enable = sflowMap.getOrDefault("sflow_flow_drop_enable", "0");
        this.src_ip = sflowMap.containsKey("src_ip") ? advanceCommonUtils.convertToString(sflowMap.get("src_ip")) : "";
        this.dst_ip = sflowMap.containsKey("dst_ip") ? advanceCommonUtils.convertToString(sflowMap.get("dst_ip")) : "";
        this.src_port = sflowMap.getOrDefault("src_port", "6343");
        this.dst_port = sflowMap.getOrDefault("dst_port", "6343");
        this.smac = sflowMap.containsKey("smac") ? advanceCommonUtils.convertToString(sflowMap.get("smac")) : "";
        this.dmac = sflowMap.containsKey("dmac") ? advanceCommonUtils.convertToString(sflowMap.get("dmac")) : "";

        for (Map.Entry<String, Object> entry : sflowMap.entrySet()) {
            String key = entry.getKey();
            Object value = entry.getValue();

            if (!"version".equals(key) && !"sflow_enable".equals(key) && !"sflow_flow_drop_enable".equals(key) &&
                    !"src_ip".equals(key) && !"dst_ip".equals(key) && !"src_port".equals(key) && !"dst_port".equals(key) &&
                    !"smac".equals(key) && !"dmac".equals(key) && !"deviceId".equals(key) && !"isUpdate".equals(key)) {

                if (value instanceof Map) {
                    @SuppressWarnings("unchecked")
                    Map<String, Object> valueMap = (Map<String, Object>) value;

                    SflowConfigInterfaceDTO interfaceDTO = new SflowConfigInterfaceDTO(valueMap);
                    this.interfaceId.put(key, interfaceDTO);
                }
            }
        }
    }

    public Map<String, Object> toMap() {
        Map<String, Object> map = new HashMap<>();
        System.out.println("Converting DTO to Map:");

        map.put("version", this.version);
        System.out.println("version: " + this.version);

        map.put("sflow_enable", this.sflow_enable);
        System.out.println("sflow_enable: " + this.sflow_enable);

        map.put("sflow_flow_drop_enable", this.sflow_flow_drop_enable);
        System.out.println("sflow_flow_drop_enable: " + this.sflow_flow_drop_enable);

        map.put("src_ip", this.src_ip);
        System.out.println("src_ip: " + this.src_ip);

        map.put("dst_ip", this.dst_ip);
        System.out.println("dst_ip: " + this.dst_ip);


        return map;
    }



}

