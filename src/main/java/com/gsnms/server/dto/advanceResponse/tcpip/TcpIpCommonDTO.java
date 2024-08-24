package com.gsnms.server.dto.advanceResponse.tcpip;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class TcpIpCommonDTO {
    @JsonProperty(value = "Feature On")
    private Object feature_on;

    @JsonProperty(value = "Ip Max Cnt")
    private Object ip_max_cnt;

    @JsonProperty(value = "Tcp Ulp List")
    private Object tcp_ulp_list;

    // Constructor to set default values
    public TcpIpCommonDTO(Map<String, Object> stringObjectMap) {
        this.feature_on = stringObjectMap.getOrDefault("feature_on", "");
        this.ip_max_cnt = stringObjectMap.getOrDefault("ip_max_cnt", "8");
        this.tcp_ulp_list = stringObjectMap.getOrDefault("tcp_ulp_list", "");
    }


}
