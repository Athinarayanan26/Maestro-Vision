package com.gsnms.server.dto.advanceResponse.flows;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SflowStatListDTO {

    @JsonProperty(value = "Package Sequence")
    private String package_sequence;

    @JsonProperty(value = "Package Sequence Counter")
    private String package_sequence_counter;

    @JsonProperty(value = "Package Sequence Flow")
    private String package_sequence_flow;

    @JsonProperty(value = "Sflow Append Queue Failed")
    private String sflow_append_queue_failed;

    @JsonProperty(value = "Sflow Buffer Create")
    private String sflow_buffer_create;

    @JsonProperty(value = "Sflow Buffer Delete")
    private String sflow_buffer_delete;

    @JsonProperty(value = "Sflow Counters Sample Send")
    private String sflow_counters_sample_send;

    @JsonProperty(value = "Sflow Flow Sample Send")
    private String sflow_flow_sample_send;


    public SflowStatListDTO(Map<String, Object> dynamicValue) {
        this.package_sequence = getStringFromMap(dynamicValue, "package_sequence");
        this.package_sequence_counter = getStringFromMap(dynamicValue, "package_sequence_counter");
        this.package_sequence_flow = getStringFromMap(dynamicValue, "package_sequence_flow");
        this.sflow_append_queue_failed = getStringFromMap(dynamicValue, "sflow_append_queue_failed");
        this.sflow_buffer_create = getStringFromMap(dynamicValue, "sflow_buffer_create");
        this.sflow_buffer_delete = getStringFromMap(dynamicValue, "sflow_buffer_delete");
        this.sflow_counters_sample_send = getStringFromMap(dynamicValue, "sflow_counters_sample_send");
        this.sflow_flow_sample_send = getStringFromMap(dynamicValue, "sflow_flow_sample_send");

    }
    private String getStringFromMap(Map<String, Object> map, String key) {
        return map.containsKey(key) ? String.valueOf(map.get(key)) : "";
    }
}
