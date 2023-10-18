package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CountersDTO {

    private Long packetIn;

    private Long packetInError;

    private Long packetInDiscard;

    private Long packetOut;

    private Long packetOutError;

    private Long packetOutDiscard;

    public CountersDTO(HashMap countersMap) {
        if (checkInputValue(countersMap.get("inUnicastPkts")) && checkInputValue(countersMap.get("inBroadcastPkts")) && checkInputValue(countersMap.get("inMulticastPkts"))) {
            this.packetIn = Long.valueOf(countersMap.get("inUnicastPkts").toString()) + Long.valueOf(countersMap.get("inBroadcastPkts").toString()) + Long.valueOf(countersMap.get("inMulticastPkts").toString());
        } else {
            this.packetIn = null;
        }
        if (checkInputValue(countersMap.get("outUnicastPkts")) && checkInputValue(countersMap.get("outBroadcastPkts")) && checkInputValue(countersMap.get("outMulticastPkts")))
            this.packetOut = Long.valueOf(countersMap.get("outUnicastPkts").toString()) + Long.valueOf(countersMap.get("outBroadcastPkts").toString()) + Long.valueOf(countersMap.get("outMulticastPkts").toString());
        else
            this.packetOut = null;
        this.packetInError = checkInputValue(countersMap.get("inErrors")) ? Long.valueOf(countersMap.get("inErrors").toString()) : null;
        this.packetInDiscard = checkInputValue(countersMap.get("inDiscards")) ? Long.valueOf(countersMap.get("inDiscards").toString()) : null;
        this.packetOutError = checkInputValue(countersMap.get("outErrors")) ? Long.valueOf(countersMap.get("outErrors").toString()) : null;
        this.packetOutDiscard = checkInputValue(countersMap.get("outDiscards")) ? Long.valueOf(countersMap.get("outDiscards").toString()) : null;
    }

    private Boolean checkInputValue(Object value) {
        return value != null && !value.toString().contains("null");
    }
}

