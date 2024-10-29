package com.gsnms.server.dto.advanceResponse.tcpEncap;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@Data
@NoArgsConstructor
public class TcpEncapStatServersListDTO {

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    @JsonProperty(value = "Pkt Drop")
    private Object pkt_drop;

    @JsonProperty(value = "Pkt Trans")
    private Object pkt_trans;

    @JsonProperty(value = "Pkt Trans Bytes")
    private Object pkt_trans_bytes;

    @JsonProperty(value = "Pre Status")
    private Object pre_status;

    @JsonProperty(value = "Streams")
    private TcpEncapStatStreamsDTO streams;  // Use your DTO here

    @JsonProperty(value = "Total Stream Cnt")
    private Object total_stream_cnt;

    @JsonProperty(value = "Working Stream Cnt")
    private Object working_stream_cnt;

    public TcpEncapStatServersListDTO(Map<String, Object> mapServerObj) {
        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.pkt_drop = mapServerObj.getOrDefault("pkt_drop", "");
        this.pkt_trans = mapServerObj.getOrDefault("pkt_trans", "");
        this.pkt_trans_bytes = mapServerObj.getOrDefault("pkt_trans_bytes", "");
        this.pre_status = mapServerObj.containsKey("pre_status") ? advanceCommonUtils.convertToString(mapServerObj.get("pre_status")) : "";

        // Use your existing TcpEncapStatStreamsDTO for handling the streams data
        Map<String, Object> streamsMap = (Map<String, Object>) mapServerObj.get("streams");
        if (streamsMap != null) {
            this.streams = new TcpEncapStatStreamsDTO(streamsMap);
        } else {
            this.streams = new TcpEncapStatStreamsDTO(new HashMap<>()); // Initialize with empty map if null
        }

        this.total_stream_cnt = mapServerObj.getOrDefault("total_stream_cnt", "");
        this.working_stream_cnt = mapServerObj.getOrDefault("working_stream_cnt", "");

        System.out.println("mapServerObject value: " + mapServerObj);
    }
}




