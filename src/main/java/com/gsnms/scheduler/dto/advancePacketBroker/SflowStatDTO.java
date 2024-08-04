package com.gsnms.scheduler.dto.advancePacketBroker;

import com.gsnms.scheduler.service.connection.DeviceGetCallConnection;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.IntStream;

@Data
@AllArgsConstructor
@NoArgsConstructor


public class SflowStatDTO {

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


    private List<String> cObj;


    public SflowStatDTO(JSONObject jsonObject) {

    }

    public SflowStatDTO(JSONObject jsonObject, String deviceId) {
        DeviceGetCallConnection deviceGetCall = new DeviceGetCallConnection();
        this.sflowCountersEnable = jsonObject.optInt("sflow_counters_enable", 0);
        this.sflowCountersExpandedEnable = jsonObject.optInt("sflow_counters_expanded_enable", 0);
        this.sflowCountersInterval = jsonObject.optInt("sflow_counters_interval", 0);
        this.sflowFlowEnable = jsonObject.optInt("sflow_flow_enable", 0);
        this.sflowFlowExpandedEnable = jsonObject.optInt("sflow_flow_expanded_enable", 0);
        this.sflowIfCountersEnable = jsonObject.optInt("sflow_if_counters_enable", 0);
        this.sflowSampleDirection = jsonObject.optString("sflow_sample_direction", "");
        this.sflowSampleMode = jsonObject.optString("sflow_sample_mode", "");
        this.sflowSampleRateMax = jsonObject.optInt("sflow_sample_rate_max", 0);
        this.sflowSampleRateThreshold = jsonObject.optInt("sflow_sample_rate_threshold", 0);
        this.sflowSampledEthernetEnable = jsonObject.optInt("sflow_sampled_ethernet_enable", 0);
        this.sflowSampledIpv4Enable = jsonObject.optInt("sflow_sampled_ipv4_enable", 0);
        this.sflowSampledIpv6Enable = jsonObject.optInt("sflow_sampled_ipv6_enable", 0);
        this.sflowSampledRawPacketEnable = jsonObject.optInt("sflow_sampled_raw_packet_enable", 0);
        this.sflowSampledRecordBytes = jsonObject.optInt("sflow_sampled_record_bytes", 0);

        this.cObj = deviceGetCall.getSflowStatCObj(deviceId);
        System.out.println("------------------printing C1------------------" + cObj);
    }


    private List<String> jsonArrayToStringList(JSONArray jsonArray) {
        return jsonArray != null ? IntStream.range(0, jsonArray.length())
                .mapToObj(jsonArray::optString)
                .collect(Collectors.toList()) : null;
    }
}
