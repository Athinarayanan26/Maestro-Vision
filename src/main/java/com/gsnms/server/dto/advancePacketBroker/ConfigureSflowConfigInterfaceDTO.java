package com.gsnms.server.dto.advancePacketBroker;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ConfigureSflowConfigInterfaceDTO {
    private int sflow_counters_enable;
    private int sflow_counters_expanded_enable;
    private int sflow_counters_interval;
    private int sflow_flow_enable;

    private int sflow_flow_expanded_enable;
    private int sflow_if_counters_enable;
//    private String sflow_sample_direction;
//    private String sflow_sample_mode;             //put is not working for this

    private int sflow_sample_rate_max;
    private int sflow_sample_rate_threshold;
    private int sflow_sampled_ethernet_enable;
    private int sflow_sampled_ipv4_enable;

    private int sflow_sampled_ipv6_enable;
    private int sflow_sampled_raw_packet_enable;
    private int sflow_sampled_record_bytes;

    private String interfaceId;
    private String deviceId;

    private Boolean isUpdate;
}
