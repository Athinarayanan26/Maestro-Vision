package com.gsnms.scheduler.dto.advancePacketBroker;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SflowInterfaceDTO {

    private int sflowCountersEnable;
    private int sflowCountersExpandedEnable;
    private int sflowCountersInterval;
    private int sflowIfCountersEnable;
    private int sflowFlowExpandedEnable;
    private int sflowSampledEthernetEnable;
    private int sflowSampledIpv4Enable;
    private int sflowSampledIpv6Enable;
    private int sflowSampledRawPacketEnable;
    private int sflowSampledRecordBytes;
    private String sflowSampledMode;
    private String sflowSampleDirection;
    private int sflowSampleRetaMax;
    private int sflowSampleRateThreshold;


    public static SflowInterfaceDTO getInterfaceList(JSONObject jsonObject) {
        SflowInterfaceDTO sflowInterfaceDTO = new SflowInterfaceDTO();
        sflowInterfaceDTO.sflowCountersEnable = jsonObject.optInt("sflow_counters_enable", 0);
        sflowInterfaceDTO.sflowCountersExpandedEnable = jsonObject.optInt("sflow_counters_expanded_enable", 0);
        sflowInterfaceDTO.sflowCountersInterval = jsonObject.optInt("sflow_counters_interval", 0);
        sflowInterfaceDTO.sflowIfCountersEnable = jsonObject.optInt("sflow_if_counters_enable", 0);
        sflowInterfaceDTO.sflowFlowExpandedEnable = jsonObject.optInt("sflow_flow_expanded_enable", 0);
        sflowInterfaceDTO.sflowSampledEthernetEnable = jsonObject.optInt("sflow_sampled_ethernet_enable", 0);
        sflowInterfaceDTO.sflowSampledIpv4Enable = jsonObject.optInt("sflow_sampled_ipv4_enable", 0);
        sflowInterfaceDTO.sflowSampledIpv6Enable = jsonObject.optInt("sflow_sampled_ipv6_enable", 0);
        sflowInterfaceDTO.sflowSampledRawPacketEnable = jsonObject.optInt("sflow_sampled_raw_packet_enable", 0);
        sflowInterfaceDTO.sflowSampledRecordBytes = jsonObject.optInt("sflow_sampled_record_bytes", 0);
        sflowInterfaceDTO.sflowSampledMode = jsonObject.optString("sflow_sampled_mode", "");
        sflowInterfaceDTO.sflowSampleDirection = jsonObject.optString("sflow_sample_direction", "");
        sflowInterfaceDTO.sflowSampleRetaMax = jsonObject.optInt("sflow_sample_reta_max", 0);
        sflowInterfaceDTO.sflowSampleRateThreshold = jsonObject.optInt("sflow_sample_rate_threshold", 0);
        return sflowInterfaceDTO;
    }
}
