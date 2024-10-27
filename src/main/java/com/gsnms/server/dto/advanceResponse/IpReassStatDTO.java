package com.gsnms.server.dto.advanceResponse;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.HashMap;
import java.util.Map;

@Getter
@Setter
@NoArgsConstructor // Lombok will generate the required no-argument constructor
public class IpReassStatDTO {
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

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

    // Constructor to set default values from a Map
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

    public Map<String, Object> toMap() {
        Map<String, Object> map = new HashMap<>();

        if (this.ip_reass_fail != null) map.put("ip_reass_fail", this.ip_reass_fail);
        if (this.ip_reass_fail_too_large != null) map.put("ip_reass_fail_too_large", this.ip_reass_fail_too_large);
        if (this.ip_reass_fail_too_many != null) map.put("ip_reass_fail_too_many", this.ip_reass_fail_too_many);
        if (this.ip_reass_peak_size != null) map.put("ip_reass_peak_size", this.ip_reass_peak_size);
        if (this.ip_reass_pkt_fail != null) map.put("ip_reass_pkt_fail", this.ip_reass_pkt_fail);
        if (this.ip_reass_pkt_success != null) map.put("ip_reass_pkt_success", this.ip_reass_pkt_success);
        if (this.ip_reass_pkts_inner != null) map.put("ip_reass_pkts_inner", this.ip_reass_pkts_inner);
        if (this.ip_reass_pkts_outer != null) map.put("ip_reass_pkts_outer", this.ip_reass_pkts_outer);
        if (this.ip_reass_success != null) map.put("ip_reass_success", this.ip_reass_success);
        if (this.ip_reass_timer_submit != null) map.put("ip_reass_timer_submit", this.ip_reass_timer_submit);
        if (this.ip_reass_timer_delete != null) map.put("ip_reass_timer_delete", this.ip_reass_timer_delete);
        if (this.ip_reass_timer_timeout != null) map.put("ip_reass_timer_timeout", this.ip_reass_timer_timeout);
        return map;
    }

}
