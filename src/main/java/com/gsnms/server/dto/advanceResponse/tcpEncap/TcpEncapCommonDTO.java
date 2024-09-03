package com.gsnms.server.dto.advanceResponse.tcpEncap;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.Map;

public class TcpEncapCommonDTO {

    @JsonProperty(value = "Feature On")
    private Object feature_on;

    @JsonProperty(value = "Mac Stream Cnt")
    private Object mac_stream_cnt;

    @JsonProperty(value = "Server Cnt")
    private Object server_cnt;

    @JsonProperty(value = "Server Grp Cnt")
    private Object server_grp_cnt;

    public TcpEncapCommonDTO(Map<String, Object> mapServerObj) {
        this.feature_on = mapServerObj.getOrDefault("feature_on", "");
        this.mac_stream_cnt = mapServerObj.getOrDefault("mac_stream_cnt", "256");
        this.server_cnt = mapServerObj.getOrDefault("server_cnt", "4");
        this.server_grp_cnt = mapServerObj.getOrDefault("server_grp_cnt", "4");
    }

    }
