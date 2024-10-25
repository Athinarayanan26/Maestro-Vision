package com.gsnms.server.dto.advanceResponse.tcp;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class TcpReassStatDTO {

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    @JsonProperty(value = "In Order Packet")
    private Object in_order_packet;

    @JsonProperty(value = "Out Of Order Packet")
    private Object out_of_order_packet;

    @JsonProperty(value = "Overlap Packet")
    private Object overlap_packet;

    @JsonProperty(value = "Retransmit Packet")
    private Object retransmit_packet;

    @JsonProperty(value = "Session Create Num")
    private Object session_create_num;

    @JsonProperty(value = "Session Demand Close Num")
    private Object session_demand_close_num;

    @JsonProperty(value = "Session Max Online Num")
    private Object session_max_online_num;

    @JsonProperty(value = "Session Online Num")
    private Object session_online_num;

    @JsonProperty(value = "Session Release Num")
    private Object session_release_num;

    @JsonProperty(value = "Session Timer Delete")
    private Object session_timer_delete;

    @JsonProperty(value = "Session Timer Submit")
    private Object session_timer_submit;

    @JsonProperty(value = "Session Timer Submit Fail")
    private Object session_timer_submit_fail;

    @JsonProperty(value = "Stream Online Num")
    private Object stream_online_num;

    @JsonProperty(value = "Stream Create Num")
    private Object stream_create_num;

    @JsonProperty(value = "Stream Release Num")
    private Object stream_release_num;

    @JsonProperty(value = "Stream Timer Delete")
    private Object stream_timer_delete;

    @JsonProperty(value = "Stream Timer Submit")
    private Object stream_timer_submit;

    @JsonProperty(value = "Stream Timer Submit Fail")
    private Object stream_timer_submit_fail;

    @JsonProperty(value = "Tcp Cache Pkts")
    private Object tcp_cache_pkts;

    @JsonProperty(value = "Release Cache Num")
    private Object release_cache_num;

    // Constructor to set default values
    public TcpReassStatDTO(Map<String, Object> stringObjectMap) {
        this.in_order_packet = stringObjectMap.getOrDefault("in_order_packet", "");
        this.out_of_order_packet = stringObjectMap.getOrDefault("out_of_order_packet", "");
        this.overlap_packet = stringObjectMap.getOrDefault("overlap_packet", "");
        this.retransmit_packet = stringObjectMap.getOrDefault("retransmit_packet", "");
        this.session_create_num = stringObjectMap.getOrDefault("session_create_num", "");
        this.session_demand_close_num = stringObjectMap.getOrDefault("session_demand_close_num", "");
        this.session_max_online_num = stringObjectMap.getOrDefault("session_max_online_num", "");
        this.session_online_num = stringObjectMap.getOrDefault("session_online_num", "");
        this.session_release_num = stringObjectMap.getOrDefault("session_release_num", "");
        this.session_timer_delete = stringObjectMap.getOrDefault("session_timer_delete", "");
        this.session_timer_submit = stringObjectMap.getOrDefault("session_timer_submit", "");
        this.session_timer_submit_fail = stringObjectMap.getOrDefault("session_timer_submit_fail", "");
        this.stream_online_num = stringObjectMap.getOrDefault("stream_online_num", "");
        this.stream_create_num = stringObjectMap.getOrDefault("stream_create_num", "");
        this.stream_release_num = stringObjectMap.getOrDefault("stream_release_num", "");
        this.stream_timer_delete = stringObjectMap.getOrDefault("stream_timer_delete", "");
        this.stream_timer_submit = stringObjectMap.getOrDefault("stream_timer_submit", "");
        this.stream_timer_submit_fail = stringObjectMap.getOrDefault("stream_timer_submit_fail", "");
        this.tcp_cache_pkts = stringObjectMap.getOrDefault("tcp_cache_pkts", "");
        this.release_cache_num = stringObjectMap.getOrDefault("release_cache_num", "");
    }

    // Method to convert DTO to a Map with null handling
    public Map<String, Object> toMap() {
        Map<String, Object> map = new HashMap<>();
        map.put("in_order_packet", this.in_order_packet != null ? this.in_order_packet : 0);
        map.put("out_of_order_packet", this.out_of_order_packet != null ? this.out_of_order_packet : 0);
        map.put("overlap_packet", this.overlap_packet != null ? this.overlap_packet : 0);
        map.put("retransmit_packet", this.retransmit_packet != null ? this.retransmit_packet : 0);
        map.put("session_create_num", this.session_create_num != null ? this.session_create_num : 0);
        map.put("session_demand_close_num", this.session_demand_close_num != null ? this.session_demand_close_num : 0);
        map.put("session_max_online_num", this.session_max_online_num != null ? this.session_max_online_num : 0);
        map.put("session_online_num", this.session_online_num != null ? this.session_online_num : 0);
        map.put("session_release_num", this.session_release_num != null ? this.session_release_num : 0);
        map.put("session_timer_delete", this.session_timer_delete != null ? this.session_timer_delete : 0);
        map.put("session_timer_submit", this.session_timer_submit != null ? this.session_timer_submit : 0);
        map.put("session_timer_submit_fail", this.session_timer_submit_fail != null ? this.session_timer_submit_fail : 0);
        map.put("stream_online_num", this.stream_online_num != null ? this.stream_online_num : 0);
        map.put("stream_create_num", this.stream_create_num != null ? this.stream_create_num : 0);
        map.put("stream_release_num", this.stream_release_num != null ? this.stream_release_num : 0);
        map.put("stream_timer_delete", this.stream_timer_delete != null ? this.stream_timer_delete : 0);
        map.put("stream_timer_submit", this.stream_timer_submit != null ? this.stream_timer_submit : 0);
        map.put("stream_timer_submit_fail", this.stream_timer_submit_fail != null ? this.stream_timer_submit_fail : 0);
        map.put("tcp_cache_pkts", this.tcp_cache_pkts != null ? this.tcp_cache_pkts : 0);
        map.put("release_cache_num", this.release_cache_num != null ? this.release_cache_num : 0);
        return map;
    }

}