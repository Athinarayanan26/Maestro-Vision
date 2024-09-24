package com.gsnms.server.dto.advanceResponse.flows;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor

public class NetflowConfigDTO {


    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;



    @JsonProperty(value = "Version")
    private Object version;

    @JsonProperty(value = "Netflow Enable")
    private Object netflow_enable;

    @JsonProperty(value = "Netflow Packet Enable")
    private Object netflow_packet_enable;

    @JsonProperty(value = "Ingress Interface")
    private String ingress_interface;

    @JsonProperty(value = "Netflow Sample Mode")
    private String netflow_sample_mode;

    @JsonProperty(value = "Netflow Sample Rate Interval")
    private Object netflow_sample_rate_interval;

    @JsonProperty(value = "Repot Data Cnt")
    private Object repot_data_cnt;

    @JsonProperty(value = "Repot Data Minutes")
    private Object repot_data_minutes;

    @JsonProperty(value = "Source Ip")
    private Object src_ip;

    @JsonProperty(value = "Destination Ip List")
    private Object dst_ip_list;

    @JsonProperty(value = "Source Port")
    private Object src_port;

    @JsonProperty(value = "Destination Port")
    private Object dst_port;

    @JsonProperty(value = "Source Mac")
    private Object smac;

    @JsonProperty(value = "Mode")
    private Object mode;

    @JsonProperty(value = "Destination Mac List")
    private Object dmac_list;

    @JsonProperty(value = "Netflow Data Timeout")
    private Object netflow_data_timeout;

    @JsonProperty(value = "Netflow Delay Timeout")
    private Object netflow_delay_timeout;

    @JsonProperty(value = "Netflow Template Timeout")
    private Object netflow_template_timeout;

    // Constructor to handle Map input, allowing for different types
    public NetflowConfigDTO(Map<String, Object> netflowMap) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.version = netflowMap.getOrDefault("version", "");
        this.netflow_enable = netflowMap.getOrDefault("netflow_enable", "0");
        this.netflow_packet_enable = netflowMap.getOrDefault("netflow_packet_enable", "0");
        this.ingress_interface = netflowMap.containsKey("ingress_interface") ?advanceCommonUtils.convertToString(netflowMap.get("ingress_interface")) : "X1";
        this.netflow_sample_mode = netflowMap.containsKey("netflow_sample_mode") ? advanceCommonUtils.convertToString(netflowMap.get("netflow_sample_mode")) : "None";
        this.netflow_sample_rate_interval = netflowMap.getOrDefault("netflow_sample_rate_interval", "0");
        this.repot_data_cnt = netflowMap.getOrDefault("repot_data_cnt", "16384");
        this.repot_data_minutes = netflowMap.getOrDefault("repot_data_minutes", "1");
        this.src_ip = netflowMap.getOrDefault("src_ip", "");
        this.dst_ip_list = netflowMap.getOrDefault("dst_ip_list", "");
        this.src_port = netflowMap.getOrDefault("src_port", "");
        this.dst_port = netflowMap.getOrDefault("dst_port", "");
        this.smac = netflowMap.getOrDefault("smac", "");
        this.mode = netflowMap.getOrDefault("mode", "");
        this.dmac_list = netflowMap.getOrDefault("dmac_list", "");
        this.netflow_data_timeout = netflowMap.getOrDefault("netflow_data_timeout", "");
        this.netflow_delay_timeout = netflowMap.getOrDefault("netflow_delay_timeout", "");
        this.netflow_template_timeout = netflowMap.getOrDefault("netflow_template_timeout", "");
    }


}
