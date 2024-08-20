package com.gsnms.server.dto.advanceResponse.flows;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor


public class NetflowStatDTO {

    @JsonProperty(value = "Netflow Send Template Pkts")
    private String netflow_send_tempalte_pkts;

    @JsonProperty(value = "Netflow Send Data Pkts")
    private String netflow_send_data_pkts;

    @JsonProperty(value = "Netflow Data Delete Timer")
    private String netflow_data_delete_timer;

    @JsonProperty(value = "Package Sequence")
    private String package_sequence;

    @JsonProperty(value = "Reserved")
    private String reserved;

    @JsonProperty(value = "Collected Pkt Cnt")
    private String collected_pkt_cnt;

    @JsonProperty(value = "Netflow Data Submit Timer Fail")
    private String netflow_data_submit_timer_fail;

    @JsonProperty(value = "Collected Bytes Cnt")
    private String collected_bytes_cnt;

    @JsonProperty(value = "Netflow Session Create")
    private String netflow_session_create;

    @JsonProperty(value = "Netflow Session Delete")
    private String netflow_session_delete;

    @JsonProperty(value = "Netflow Data Submit Timer")
    private String netflow_data_submit_timer;


    public NetflowStatDTO(Map<String, Object> netflowMap) {
        this.netflow_send_tempalte_pkts = netflowMap.containsKey("netflow_send_tempalte_pkts") ? String.valueOf(netflowMap.get("netflow_send_tempalte_pkts")) : "0";
        this.netflow_send_data_pkts = netflowMap.containsKey("netflow_send_data_pkts") ? String.valueOf(netflowMap.get("netflow_send_data_pkts")) : "0";
        this.netflow_data_delete_timer = netflowMap.containsKey("netflow_data_delete_timer") ? String.valueOf(netflowMap.get("netflow_data_delete_timer")) : "0";
        this.package_sequence = netflowMap.containsKey("package_sequence") ? String.valueOf(netflowMap.get("package_sequence")) : "0";
        this.reserved = netflowMap.containsKey("reserved") ? String.valueOf(netflowMap.get("reserved")) : "0";
        this.collected_pkt_cnt = netflowMap.containsKey("collected_pkt_cnt") ? String.valueOf(netflowMap.get("collected_pkt_cnt")) : "0";
        this.netflow_data_submit_timer_fail = netflowMap.containsKey("netflow_data_submit_timer_fail") ? String.valueOf(netflowMap.get("netflow_data_submit_timer_fail")) : "0";
        this.collected_bytes_cnt = netflowMap.containsKey("collected_bytes_cnt") ? String.valueOf(netflowMap.get("collected_bytes_cnt")) : "0";
        this.netflow_session_create = netflowMap.containsKey("netflow_session_create") ? String.valueOf(netflowMap.get("netflow_session_create")) : "0";
        this.netflow_session_delete = netflowMap.containsKey("netflow_session_delete") ? String.valueOf(netflowMap.get("netflow_session_delete")) : "0";
        this.netflow_data_submit_timer = netflowMap.containsKey("netflow_data_submit_timer") ? String.valueOf(netflowMap.get("netflow_data_submit_timer")) : "0";
    }
    


}
