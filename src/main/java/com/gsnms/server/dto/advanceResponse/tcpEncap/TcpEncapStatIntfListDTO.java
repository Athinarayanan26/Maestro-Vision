package com.gsnms.server.dto.advanceResponse.tcpEncap;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;
@Data
@AllArgsConstructor
@NoArgsConstructor
public class TcpEncapStatIntfListDTO {
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    @JsonProperty(value = "Pkt Drop")
    private Object pkt_drop;

    @JsonProperty(value = "Pkt Received")
    private Object pkt_received;

    @JsonProperty(value = "Pkt Received Bytes")
    private Object pkt_received_bytes;

    @JsonProperty(value = "Server Stream Cnt")
    private Object server_stream_cnt;

    public TcpEncapStatIntfListDTO(Map<String, Object> mapIntfObj) {
        this.pkt_drop = mapIntfObj.getOrDefault("pkt_drop", "");
        this.pkt_received = mapIntfObj.getOrDefault("pkt_received", "");
        this.pkt_received_bytes = mapIntfObj.getOrDefault("pkt_received_bytes", "");
        this.server_stream_cnt = mapIntfObj.getOrDefault("server_stream_cnt", "");

    }
}
