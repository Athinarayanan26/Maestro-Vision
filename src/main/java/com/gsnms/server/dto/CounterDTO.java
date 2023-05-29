package com.gsnms.server.dto;

import lombok.Data;
import org.json.JSONObject;

@Data
public class CounterDTO {

    private Long packetIn;

    private Long packetInError;

    private Long packetInDiscard;

    private Long packetOut;

    private Long packetOutError;

    private Long packetOutDiscard;

    public CounterDTO(JSONObject jsonObject) {
        this.packetIn = Long.valueOf(jsonObject.get("in-unicast-pkts").toString()) + Long.valueOf(jsonObject.get("in-broadcast-pkts").toString()) + Long.valueOf(jsonObject.get("in-multicast-pkts").toString());
        this.packetInError = Long.valueOf(jsonObject.get("in-errors").toString());
        this.packetInDiscard = Long.valueOf(jsonObject.get("in-discards").toString());
        this.packetOut = Long.valueOf(jsonObject.get("out-unicast-pkts").toString()) + Long.valueOf(jsonObject.get("out-broadcast-pkts").toString()) + Long.valueOf(jsonObject.get("out-multicast-pkts").toString());
        this.packetOutError = Long.valueOf(jsonObject.get("out-errors").toString());
        this.packetOutDiscard = Long.valueOf(jsonObject.get("out-discards").toString());
    }
}
