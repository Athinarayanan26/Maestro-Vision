package com.gsnms.server.dto.advanceResponse.tcpEncap;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.Map;

public class TcpEncapStatStreamsDTO {
    @JsonProperty(value = "Bytes")
    private Object bytes;

    @JsonProperty(value = "Pkt")
    private Object pkt;

    @JsonProperty(value = "Sport")
    private Object sport;

    @JsonProperty(value = "State")
    private String state;

    @JsonProperty(value = "Time")
    private Object time;
    public TcpEncapStatStreamsDTO(Map<String, Object> mapObj) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.bytes = mapObj.getOrDefault("bytes", "");
        this.pkt = mapObj.getOrDefault("pkt", "");
        this.sport = mapObj.getOrDefault("sport", "");
        this.state = mapObj.containsKey("state") ?advanceCommonUtils.convertToString(mapObj.get("state")) : "";

        this.time = mapObj.getOrDefault("time", "");
    }
}
