package com.gsnms.server.dto.advancePacketBroker;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ConfigSflowStatInterface {

    private String interfaceId;
    private String deviceId;
    private Boolean isUpdate;

    private Long package_sequence;
    private Long package_sequence_counter;
    private Long package_sequence_flow;
    private Long sflow_append_queue_failed;
    private Long sflow_buffer_create;
    private Long sflow_buffer_delete;
    private Long sflow_counters_sample_send;
    private Long sflow_flow_sample_send;
}
