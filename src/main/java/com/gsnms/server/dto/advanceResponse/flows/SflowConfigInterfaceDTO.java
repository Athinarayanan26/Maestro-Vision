package com.gsnms.server.dto.advanceResponse.flows;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
public class SflowConfigInterfaceDTO {
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String interfaceId;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    @JsonProperty(value = "Sflow Counters Enable")
    private Object sflow_counters_enable;

    @JsonProperty(value = "Sflow Counters Expanded Enable")
    private Object sflow_counters_expanded_enable;

    @JsonProperty(value = "Sflow Counters Interval")
    private Object sflow_counters_interval;

    @JsonProperty(value = "Sflow Flow Enable")
    private Object sflow_flow_enable;

    @JsonProperty(value = "Sflow Flow Expanded Enable")
    private Object sflow_flow_expanded_enable;

    @JsonProperty(value = "Sflow If Counters Enable")
    private Object sflow_if_counters_enable;

    @JsonProperty(value = "Sflow Sample Direction")
    private String sflow_sample_direction;

    @JsonProperty(value = "Sflow Sample Mode")
    private String sflow_sample_mode;

    @JsonProperty(value = "Sflow Sample Rate Max")
    private Object sflow_sample_rate_max;

    @JsonProperty(value = "Sflow Sample Rate Threshold")
    private Object sflow_sample_rate_threshold;

    @JsonProperty(value = "Sflow Sampled Ethernet Enable")
    private Object sflow_sampled_ethernet_enable;

    @JsonProperty(value = "Sflow Sampled IPv4 Enable")
    private Object sflow_sampled_ipv4_enable;

    @JsonProperty(value = "Sflow Sampled IPv6 Enable")
    private Object sflow_sampled_ipv6_enable;

    @JsonProperty(value = "Sflow Sampled Raw Packet Enable")
    private Object sflow_sampled_raw_packet_enable;

    @JsonProperty(value = "Sflow Sampled Record Bytes")
    private Object sflow_sampled_record_bytes;

    public SflowConfigInterfaceDTO(Map<String, Object> dynamicObj) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.sflow_counters_enable = dynamicObj.getOrDefault("sflow_counters_enable", "0");
        this.sflow_counters_expanded_enable = dynamicObj.getOrDefault("sflow_counters_expanded_enable", "0");
        this.sflow_counters_interval = dynamicObj.getOrDefault("sflow_counters_interval", "120");
        this.sflow_flow_enable = dynamicObj.getOrDefault("sflow_flow_enable", "0");
        this.sflow_flow_expanded_enable = dynamicObj.getOrDefault("sflow_flow_expanded_enable", "0");
        this.sflow_if_counters_enable = dynamicObj.getOrDefault("sflow_if_counters_enable", "0");
        this.sflow_sample_direction = dynamicObj.containsKey("sflow_sample_direction") ?advanceCommonUtils.convertToString(dynamicObj.get("sflow_sample_direction")) : "Sample_node";
        this.sflow_sample_mode = dynamicObj.containsKey("sflow_sample_mode") ?advanceCommonUtils.convertToString(dynamicObj.get("sflow_sample_mode")) : "random_sampling";
        this.sflow_sample_rate_max = dynamicObj.getOrDefault("sflow_sample_rate_max", "100000");
        this.sflow_sample_rate_threshold = dynamicObj.getOrDefault("sflow_sample_rate_threshold", "1000");
        this.sflow_sampled_ethernet_enable = dynamicObj.getOrDefault("sflow_sampled_ethernet_enable", "0");
        this.sflow_sampled_ipv4_enable = dynamicObj.getOrDefault("sflow_sampled_ipv4_enable", "0");
        this.sflow_sampled_ipv6_enable = dynamicObj.getOrDefault("sflow_sampled_ipv6_enable", "0");
        this.sflow_sampled_raw_packet_enable = dynamicObj.getOrDefault("sflow_sampled_raw_packet_enable", "0");
        this.sflow_sampled_record_bytes = dynamicObj.getOrDefault("sflow_sampled_record_bytes", "0");
    }


}

