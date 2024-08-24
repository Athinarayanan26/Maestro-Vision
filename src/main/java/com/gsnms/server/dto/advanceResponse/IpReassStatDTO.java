package com.gsnms.server.dto.advanceResponse;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.Map;

public class IpReassStatDTO {
    @JsonProperty(value = "Ip Reass Fail")
    private Object ip_reass_fail;

    @JsonProperty(value = "Ip Reass Fail Too Large")
    private Object ip_reass_fail_too_large;

    @JsonProperty(value = "Ip Reass Fail Too Many")
    private Object ip_reass_fail_too_many;

    @JsonProperty(value = "Ip Reass Peak Size")
    private Object ip_reass_peak_size;

    @JsonProperty(value = "Ip Reass Pkt Fail")
    private Object ip_reass_pkt_fail;

    @JsonProperty(value = "Ip Reass Pkt Success")
    private Object ip_reass_pkt_success;

    @JsonProperty(value = "Ip Reass Pkts Inner")
    private Object ip_reass_pkts_inner;

    @JsonProperty(value = "Ip Reass Pkts Outer")
    private Object ip_reass_pkts_outer;

    @JsonProperty(value = "Ip Reass Success")
    private Object ip_reass_success;

    @JsonProperty(value = "Ip Reass Timer Submit")
    private Object ip_reass_timer_submit;

    @JsonProperty(value = "Ip Reass Timer Delete")
    private Object ip_reass_timer_delete;

    @JsonProperty(value = "Ip Reass Timer Timeout")
    private Object ip_reass_timer_timeout;

    // Constructor to set default values
    public IpReassStatDTO(Map<String, Object> stringObjectMap) {
        this.ip_reass_fail = stringObjectMap.getOrDefault("ip_reass_fail", "0");
        this.ip_reass_fail_too_large = stringObjectMap.getOrDefault("ip_reass_fail_too_large", "0");
        this.ip_reass_fail_too_many = stringObjectMap.getOrDefault("ip_reass_fail_too_many", "0");
        this.ip_reass_peak_size = stringObjectMap.getOrDefault("ip_reass_peak_size", "0");
        this.ip_reass_pkt_fail = stringObjectMap.getOrDefault("ip_reass_pkt_fail", "0");
        this.ip_reass_pkt_success = stringObjectMap.getOrDefault("ip_reass_pkt_success", "0");
        this.ip_reass_pkts_inner = stringObjectMap.getOrDefault("ip_reass_pkts_inner", "0");
        this.ip_reass_pkts_outer = stringObjectMap.getOrDefault("ip_reass_pkts_outer", "0");
        this.ip_reass_success = stringObjectMap.getOrDefault("ip_reass_success", "0");
        this.ip_reass_timer_submit = stringObjectMap.getOrDefault("ip_reass_timer_submit", "0");
        this.ip_reass_timer_delete = stringObjectMap.getOrDefault("ip_reass_timer_delete", "0");
        this.ip_reass_timer_timeout = stringObjectMap.getOrDefault("ip_reass_timer_timeout", "0");
    }


}
