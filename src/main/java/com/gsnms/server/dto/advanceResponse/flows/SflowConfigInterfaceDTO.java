package com.gsnms.server.dto.advanceResponse.flows;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

import java.util.Map;
//import org.json.JSONObject;

@Data
//@NoArgsConstructor
//@AllArgsConstructor
public class SflowConfigInterfaceDTO {

    @JsonProperty(value = "Sflow Counters Enable")
    private String sflow_counters_enable;

    @JsonProperty(value = "Sflow Counters Expanded Enable")
    private String sflow_counters_expanded_enable;

    @JsonProperty(value = "Sflow Counters Interval")
    private String sflow_counters_interval;

    @JsonProperty(value = "Sflow Flow Enable")
    private String sflow_flow_enable;

    @JsonProperty(value = "Sflow Flow Expanded Enable")
    private String sflow_flow_expanded_enable;

    @JsonProperty(value = "Sflow If Counters Enable")
    private String sflow_if_counters_enable;

    @JsonProperty(value = "Sflow Sample Direction")
    private String sflow_sample_direction;

    @JsonProperty(value = "Sflow Sample Mode")
    private String sflow_sample_mode;

    @JsonProperty(value = "Sflow Sample Rate Max")
    private String sflow_sample_rate_max;

    @JsonProperty(value = "Sflow Sample Rate Threshold")
    private String sflow_sample_rate_threshold;

    @JsonProperty(value = "Sflow Sampled Ethernet Enable")
    private String sflow_sampled_ethernet_enable;

    @JsonProperty(value = "Sflow Sampled IPv4 Enable")
    private String sflow_sampled_ipv4_enable;

    @JsonProperty(value = "Sflow Sampled IPv6 Enable")
    private String sflow_sampled_ipv6_enable;

    @JsonProperty(value = "Sflow Sampled Raw Packet Enable")
    private String sflow_sampled_raw_packet_enable;

    @JsonProperty(value = "Sflow Sampled Record Bytes")
    private String sflow_sampled_record_bytes;

    public SflowConfigInterfaceDTO(Map<String, Object> dynamicObj) {
        this.sflow_counters_enable = getStringFromMap(dynamicObj, "sflow_counters_enable");
        this.sflow_counters_expanded_enable = getStringFromMap(dynamicObj, "sflow_counters_expanded_enable");
        this.sflow_counters_interval = getStringFromMap(dynamicObj, "sflow_counters_interval");
        this.sflow_flow_enable = getStringFromMap(dynamicObj, "sflow_flow_enable");
        this.sflow_flow_expanded_enable = getStringFromMap(dynamicObj, "sflow_flow_expanded_enable");
        this.sflow_if_counters_enable = getStringFromMap(dynamicObj, "sflow_if_counters_enable");
        this.sflow_sample_direction = getStringFromMap(dynamicObj, "sflow_sample_direction");
        this.sflow_sample_mode = getStringFromMap(dynamicObj, "sflow_sample_mode");
        this.sflow_sample_rate_max = getStringFromMap(dynamicObj, "sflow_sample_rate_max");
        this.sflow_sample_rate_threshold = getStringFromMap(dynamicObj, "sflow_sample_rate_threshold");
        this.sflow_sampled_ethernet_enable = getStringFromMap(dynamicObj, "sflow_sampled_ethernet_enable");
        this.sflow_sampled_ipv4_enable = getStringFromMap(dynamicObj, "sflow_sampled_ipv4_enable");
        this.sflow_sampled_ipv6_enable = getStringFromMap(dynamicObj, "sflow_sampled_ipv6_enable");
        this.sflow_sampled_raw_packet_enable = getStringFromMap(dynamicObj, "sflow_sampled_raw_packet_enable");
        this.sflow_sampled_record_bytes = getStringFromMap(dynamicObj, "sflow_sampled_record_bytes");

    }

    private String getStringFromMap(Map<String, Object> map, String key) {
        return map.containsKey(key) ? String.valueOf(map.get(key)) : "";
    }
}
