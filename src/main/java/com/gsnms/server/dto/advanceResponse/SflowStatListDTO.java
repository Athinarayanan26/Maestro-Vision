package com.gsnms.server.dto.advanceResponse;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SflowStatListDTO {

    private Long package_sequence;
    private Long package_sequence_counter;
    private Long package_sequence_flow;
    private Long sflow_append_queue_failed;
    private Long sflow_buffer_create;
    private Long sflow_buffer_delete;
    private Long sflow_counters_sample_send;
    private Long sflow_flow_sample_send;


}
