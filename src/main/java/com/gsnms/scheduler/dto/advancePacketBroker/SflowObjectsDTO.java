package com.gsnms.scheduler.dto.advancePacketBroker;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SflowObjectsDTO {

    private int sflowCountersEnable;
    private int sflowCountersExpandedEnable;
    private int sflowCountersInterval;
    private int sflowFlowEnable;
    private int sflowFlowExpandedEnable;
    private int sflowIfCountersEnable;
    private String sflowSampleDirection;
    private String sflowSampleMode;
    private int sflowSampleRateMax;
    private int sflowSampleRateThreshold;
    private int sflowSampledEthernetEnable;
    private int sflowSampledIpv4Enable;
    private int sflowSampledIpv6Enable;
    private int sflowSampledRawPacketEnable;
    private int sflowSampledRecordBytes;


    public static SflowObjectsDTO getCList(JSONObject jsonObject) {
        SflowObjectsDTO sflowObjectsDTO = new SflowObjectsDTO();
        sflowObjectsDTO.sflowCountersEnable = jsonObject.optInt("sflow_counters_enable", 0);
        sflowObjectsDTO.sflowCountersExpandedEnable = jsonObject.optInt("sflow_counters_expanded_enable", 0);
        sflowObjectsDTO.sflowCountersInterval = jsonObject.optInt("sflow_counters_interval", 0);
        sflowObjectsDTO.sflowFlowEnable = jsonObject.optInt("sflow_flow_enable", 0);
        sflowObjectsDTO.sflowFlowExpandedEnable = jsonObject.optInt("sflow_flow_expanded_enable", 0);
        sflowObjectsDTO.sflowIfCountersEnable = jsonObject.optInt("sflow_if_counters_enable", 0);
        sflowObjectsDTO.sflowSampleDirection = jsonObject.optString("sflow_sample_direction", "");
        sflowObjectsDTO.sflowSampleMode = jsonObject.optString("sflow_sample_mode", "");
        sflowObjectsDTO.sflowSampleRateMax = jsonObject.optInt("sflow_sample_rate_max", 0);
        sflowObjectsDTO.sflowSampleRateThreshold = jsonObject.optInt("sflow_sample_rate_threshold", 0);
        sflowObjectsDTO.sflowSampledEthernetEnable = jsonObject.optInt("sflow_sampled_ethernet_enable", 0);
        sflowObjectsDTO.sflowSampledIpv4Enable = jsonObject.optInt("sflow_sampled_ipv4_enable", 0);
        sflowObjectsDTO.sflowSampledIpv6Enable = jsonObject.optInt("sflow_sampled_ipv6_enable", 0);
        sflowObjectsDTO.sflowSampledRawPacketEnable = jsonObject.optInt("sflow_sampled_raw_packet_enable", 0);
        sflowObjectsDTO.sflowSampledRecordBytes = jsonObject.optInt("sflow_sampled_record_bytes", 0);
    return sflowObjectsDTO;
    }
}
