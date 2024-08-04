package com.gsnms.scheduler.dto.advancePacketBroker;

import org.json.JSONObject;

public class SflowStatListDTO {

    private Long packageSequence;
    private Long packageSequenceCounter;
    private Long packageSequenceFlow;
    private Long sflowAppendQueueFailed;
    private Long sflowBufferCreate;
    private Long sflowBufferDelete;
    private Long sflowCountersSampleSend;
    private Long sflowFlowSampleSend;


    public static SflowStatListDTO getStatCList(JSONObject jsonObject) {
        SflowStatListDTO sflowStatListDTO = new SflowStatListDTO();

        sflowStatListDTO.packageSequence = jsonObject.optLong("package_sequence", 0L);
        sflowStatListDTO.packageSequenceCounter = jsonObject.optLong("package_sequence_counter", 0L);
        sflowStatListDTO.packageSequenceFlow = jsonObject.optLong("package_sequence_flow", 0L);
        sflowStatListDTO.sflowAppendQueueFailed = jsonObject.optLong("sflow_append_queue_failed", 0L);
        sflowStatListDTO.sflowBufferCreate = jsonObject.optLong("sflow_buffer_create", 0L);
        sflowStatListDTO.sflowBufferDelete = jsonObject.optLong("sflow_buffer_delete", 0L);
        sflowStatListDTO.sflowCountersSampleSend = jsonObject.optLong("sflow_counters_sample_send", 0L);
        sflowStatListDTO.sflowFlowSampleSend = jsonObject.optLong("sflow_flow_sample_send", 0L);
        return sflowStatListDTO;

    }
}
