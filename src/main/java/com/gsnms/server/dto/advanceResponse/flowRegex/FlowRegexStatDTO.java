package com.gsnms.server.dto.advanceResponse.flowRegex;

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
public class FlowRegexStatDTO {

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    @JsonProperty(value = "Flow Regex Cache Node Alloc")
    private Object flow_regex_cache_node_alloc;

    @JsonProperty(value = "Flow Regex Cache Node Alloc Fail")
    private Object flow_regex_cache_node_alloc_fail;

    @JsonProperty(value = "Flow Regex Cache Node Release")
    private Object flow_regex_cache_node_release;

    @JsonProperty(value = "Flow Regex Pkt Node Alloc Fail")
    private Object flow_regex_pkt_node_alloc_fail;

    @JsonProperty(value = "Flow Regex Timer Delete")
    private Object flow_regex_timer_delete;

    @JsonProperty(value = "Flow Regex Timer Submit")
    private Object flow_regex_timer_submit;

    @JsonProperty(value = "Flow Regex Timer Submit Fail")
    private Object flow_regex_timer_submit_fail;

    @JsonProperty(value = "Online Session Num")
    private Object online_session_num;

    @JsonProperty(value = "Total Cache Num")
    private Object total_cache_num;

    // Constructor to set default values
    public FlowRegexStatDTO(Map<String, Object> stringObjectMap) {
        this.flow_regex_cache_node_alloc = stringObjectMap.getOrDefault("flow_regex_cache_node_alloc", "0");
        this.flow_regex_cache_node_alloc_fail = stringObjectMap.getOrDefault("flow_regex_cache_node_alloc_fail", "0");
        this.flow_regex_cache_node_release = stringObjectMap.getOrDefault("flow_regex_cache_node_release", "0");
        this.flow_regex_pkt_node_alloc_fail = stringObjectMap.getOrDefault("flow_regex_pkt_node_alloc_fail", "0");
        this.flow_regex_timer_delete = stringObjectMap.getOrDefault("flow_regex_timer_delete", "0");
        this.flow_regex_timer_submit = stringObjectMap.getOrDefault("flow_regex_timer_submit", "0");
        this.flow_regex_timer_submit_fail = stringObjectMap.getOrDefault("flow_regex_timer_submit_fail", "0");
        this.online_session_num = stringObjectMap.getOrDefault("online_session_num", "0");
        this.total_cache_num = stringObjectMap.getOrDefault("total_cache_num", "0");
    }

    public Map<String, Object> toMap() {

        Map<String, Object> map = new HashMap<>();
        System.out.println("Converting DTO to Map:");

        if (this.flow_regex_cache_node_alloc != null) {
            map.put("flow_timeout", this.flow_regex_cache_node_alloc);
        }


        System.out.println("Converting DTO to Map:");

        if (this.flow_regex_cache_node_alloc_fail != null) {
            map.put("flow_regex_cache_node_alloc_fail", this.flow_regex_cache_node_alloc_fail);
        }


        if (this.flow_regex_cache_node_release != null) {
            map.put("flow_regex_cache_node_release", this.flow_regex_cache_node_release);
        }

        if (this.flow_regex_pkt_node_alloc_fail != null) {
            map.put("flow_regex_pkt_node_alloc_fail", this.flow_regex_pkt_node_alloc_fail);
        }

        if (this.flow_regex_timer_delete != null) {
            map.put("flow_regex_timer_delete", this.flow_regex_timer_delete);
        }

        if (this.flow_regex_timer_submit != null) {
            map.put("flow_regex_timer_submit", this.flow_regex_timer_submit);
        }

        if (this.flow_regex_timer_submit_fail != null) {
            map.put("flow_regex_timer_submit_fail", this.flow_regex_timer_submit_fail);
        }

        if (this.online_session_num != null) {
            map.put("online_session_num", this.online_session_num);
        }

        if (this.total_cache_num != null) {
            map.put("total_cache_num", this.total_cache_num);
        }


        System.out.println("mapping"+map);
        return map;
    }
}
