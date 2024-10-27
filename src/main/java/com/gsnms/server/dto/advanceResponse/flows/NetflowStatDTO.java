package com.gsnms.server.dto.advanceResponse.flows;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

import java.util.HashMap;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor


public class NetflowStatDTO {

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    @JsonProperty(value = "Netflow Send Template Pkts")
    private Object netflow_send_tempalte_pkts;

    @JsonProperty(value = "Netflow Send Data Pkts")
    private Object netflow_send_data_pkts;

    @JsonProperty(value = "Netflow Data Delete Timer")
    private Object netflow_data_delete_timer;

    @JsonProperty(value = "Package Sequence")
    private Object package_sequence;

    @JsonProperty(value = "Reserved")
    private Object reserved;

    @JsonProperty(value = "Collected Pkt Cnt")
    private Object collected_pkt_cnt;

    @JsonProperty(value = "Netflow Data Submit Timer Fail")
    private Object netflow_data_submit_timer_fail;

    @JsonProperty(value = "Collected Bytes Cnt")
    private Object collected_bytes_cnt;

    @JsonProperty(value = "Netflow Session Create")
    private Object netflow_session_create;

    @JsonProperty(value = "Netflow Session Delete")
    private Object netflow_session_delete;

    @JsonProperty(value = "Netflow Data Submit Timer")
    private Object netflow_data_submit_timer;


    public NetflowStatDTO(Map<String, Object> netflowMap) {   //DEFAULT VALUES CHECKED
//        this.netflow_send_tempalte_pkts = netflowMap.containsKey("netflow_send_tempalte_pkts") ? Object.valueOf(netflowMap.get("netflow_send_tempalte_pkts")) : "";
//        this.netflow_send_data_pkts = netflowMap.containsKey("netflow_send_data_pkts") ? Object.valueOf(netflowMap.get("netflow_send_data_pkts")) : "";
//        this.netflow_data_delete_timer = netflowMap.containsKey("netflow_data_delete_timer") ? Object.valueOf(netflowMap.get("netflow_data_delete_timer")) : "";
//        this.package_sequence = netflowMap.containsKey("package_sequence") ? Object.valueOf(netflowMap.get("package_sequence")) : "";
//        this.reserved = netflowMap.containsKey("reserved") ? Object.valueOf(netflowMap.get("reserved")) : "";
//        this.collected_pkt_cnt = netflowMap.containsKey("collected_pkt_cnt") ? Object.valueOf(netflowMap.get("collected_pkt_cnt")) : "";
//        this.netflow_data_submit_timer_fail = netflowMap.containsKey("netflow_data_submit_timer_fail") ? Object.valueOf(netflowMap.get("netflow_data_submit_timer_fail")) : "";
//        this.collected_bytes_cnt = netflowMap.containsKey("collected_bytes_cnt") ? Object.valueOf(netflowMap.get("collected_bytes_cnt")) : "";
//        this.netflow_session_create = netflowMap.containsKey("netflow_session_create") ? Object.valueOf(netflowMap.get("netflow_session_create")) : "";
//        this.netflow_session_delete = netflowMap.containsKey("netflow_session_delete") ? Object.valueOf(netflowMap.get("netflow_session_delete")) : "";
//        this.netflow_data_submit_timer = netflowMap.containsKey("netflow_data_submit_timer") ? Object.valueOf(netflowMap.get("netflow_data_submit_timer")) : "";

        this.netflow_send_tempalte_pkts = netflowMap.getOrDefault("netflow_send_tempalte_pkts", "0");
        this.netflow_send_data_pkts = netflowMap.getOrDefault("netflow_send_data_pkts", "0");
        this.netflow_data_delete_timer = netflowMap.getOrDefault("netflow_data_delete_timer", "0");
        this.package_sequence = netflowMap.getOrDefault("package_sequence", "0");
        this.reserved = netflowMap.getOrDefault("reserved", "0");
        this.collected_pkt_cnt = netflowMap.getOrDefault("collected_pkt_cnt", "0");
        this.netflow_data_submit_timer_fail = netflowMap.getOrDefault("netflow_data_submit_timer_fail", "0");
        this.collected_bytes_cnt = netflowMap.getOrDefault("collected_bytes_cnt", "0");
        this.netflow_session_create = netflowMap.getOrDefault("netflow_session_create", "0");
        this.netflow_session_delete = netflowMap.getOrDefault("netflow_session_delete", "0");
        this.netflow_data_submit_timer = netflowMap.getOrDefault("netflow_data_submit_timer", "0");
    }


    public Map<String, Object> toMap() {
            Map<String, Object> map = new HashMap<>();
            System.out.println("Converting DTO to Map:");


            // New fields
            putValue(map, "netflow_send_tempalte_pkts", this.netflow_send_tempalte_pkts);
            putValue(map, "netflow_send_data_pkts", this.netflow_send_data_pkts);
            putValue(map, "netflow_data_delete_timer", this.netflow_data_delete_timer);
            putValue(map, "package_sequence", this.package_sequence);
            putValue(map, "reserved", this.reserved);
            putValue(map, "collected_pkt_cnt", this.collected_pkt_cnt);
            putValue(map, "netflow_data_submit_timer_fail", this.netflow_data_submit_timer_fail);
            putValue(map, "collected_bytes_cnt", this.collected_bytes_cnt);
            putValue(map, "netflow_session_create", this.netflow_session_create);
            putValue(map, "netflow_session_delete", this.netflow_session_delete);
            putValue(map, "netflow_data_submit_timer", this.netflow_data_submit_timer);

            return map;
        }

        private void putValue(Map<String, Object> map, String key, Object value) {
            if (value != null) {
                map.put(key, value);
                System.out.println(key + ": " + value);
            } else {
                System.out.println(key + ": null (not added to map)");
            }

    }
}
