package com.gsnms.server.dto.advanceResponse.flows;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
public class SflowStatListDTO {

    private String interfaceId;
    private String deviceId;
    private Boolean isUpdate;

    @JsonProperty(value = "Package Sequence")
    private Object package_sequence;

    @JsonProperty(value = "Package Sequence Counter")
    private Object package_sequence_counter;

    @JsonProperty(value = "Package Sequence Flow")
    private Object package_sequence_flow;

    @JsonProperty(value = "Sflow Append Queue Failed")
    private Object sflow_append_queue_failed;

    @JsonProperty(value = "Sflow Buffer Create")
    private Object sflow_buffer_create;

    @JsonProperty(value = "Sflow Buffer Delete")
    private Object sflow_buffer_delete;

    @JsonProperty(value = "Sflow Counters Sample Send")
    private Object sflow_counters_sample_send;

    @JsonProperty(value = "Sflow Flow Sample Send")
    private Object sflow_flow_sample_send;


    public SflowStatListDTO(Map<String, Object> dynamicValue) {

        this.package_sequence = dynamicValue.getOrDefault("package_sequence", "0");
        this.package_sequence_counter = dynamicValue.getOrDefault("package_sequence_counter", "0");
        this.package_sequence_flow = dynamicValue.getOrDefault("package_sequence_flow", "0");
        this.sflow_append_queue_failed = dynamicValue.getOrDefault("sflow_append_queue_failed", "0");
        this.sflow_buffer_create = dynamicValue.getOrDefault("sflow_buffer_create", "0");
        this.sflow_buffer_delete = dynamicValue.getOrDefault("sflow_buffer_delete", "0");
        this.sflow_counters_sample_send = dynamicValue.getOrDefault("sflow_counters_sample_send", "0");
        this.sflow_flow_sample_send = dynamicValue.getOrDefault("sflow_flow_sample_send", "0");
    }

}
