package com.gsnms.scheduler.dto.advancePacketBroker;

import com.arangodb.springframework.annotation.ArangoId;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;
import org.springframework.data.annotation.Id;

@Data
@AllArgsConstructor
@NoArgsConstructor


public class SflowStatDTO {

    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private int packageSequence;
    private int packageSequenceCounter;
    private int packageSequenceFlow;
    private int sflowAppendQueueFailed;
    private int sflowBufferCreate;
    private int sflowBufferDeleye;
    private int sflowCountersSampleSend;
    private int sflowFlowSampleSend;

    public SflowStatDTO(JSONObject sflowStatObj) {
    }

    public SflowStatDTO SflowStatDTO (JSONObject jsonObject) {
        SflowStatDTO sflowstat = new SflowStatDTO();
        sflowstat.packageSequence = jsonObject.optInt("package_sequence", 0);
        sflowstat.packageSequenceCounter = jsonObject.optInt("package_sequence_counter", 0);
        sflowstat.packageSequenceFlow = jsonObject.optInt("package_sequence_flow", 0);
        sflowstat.sflowAppendQueueFailed = jsonObject.optInt("sflow_append_queue_failed", 0);
        sflowstat.sflowBufferCreate = jsonObject.optInt("sflow_buffer_create", 0);
        sflowstat.sflowBufferDeleye = jsonObject.optInt("sflow_buffer_deleye", 0);
        sflowstat.sflowCountersSampleSend = jsonObject.optInt("sflow_counters_sample_send", 0);
        sflowstat.sflowFlowSampleSend = jsonObject.optInt("sflow_flow_sample_send", 0);
        return sflowstat;
    }
}
