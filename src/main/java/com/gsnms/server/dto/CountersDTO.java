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

    public CountersDTO(CounterDTO counterDTO) {
        this.packetIn = Long.valueOf(counterDTO.getInUnicastPkts()) + Long.valueOf(counterDTO.getInBroadcastPkts()) + Long.valueOf(counterDTO.getInMulticastPkts());
        this.packetInError = Long.valueOf(counterDTO.getInErrors());
        this.packetInDiscard = Long.valueOf(counterDTO.getInDiscards());
        this.packetOut = Long.valueOf(counterDTO.getOutUnicastPkts()) + Long.valueOf(counterDTO.getOutBroadcastPkts()) + Long.valueOf(counterDTO.getOutMulticastPkts());
        this.packetOutError = Long.valueOf(counterDTO.getOutErrors());
        this.packetOutDiscard = Long.valueOf(counterDTO.getOutDiscards());
    }

    public CountersDTO(HashMap countersMap) {
        this.packetIn = countersMap.get("inUnicastPkts") != null && countersMap.get("inBroadcastPkts") != null && countersMap.get("inMulticastPkts") != null  ? Long.valueOf(countersMap.get("inUnicastPkts").toString()) + Long.valueOf(countersMap.get("inBroadcastPkts").toString()) + Long.valueOf(countersMap.get("inMulticastPkts").toString()) : null;
        this.packetInError = countersMap.get("inErrors") != null ? Long.valueOf(countersMap.get("inErrors").toString()) : null;
        this.packetInDiscard = countersMap.get("inDiscards") != null ? Long.valueOf(countersMap.get("inDiscards").toString()) : null;
        this.packetOut = (countersMap.get("outUnicastPkts") != null && countersMap.get("outBroadcastPkts") != null && countersMap.get("outMulticastPkts") != null) ? Long.valueOf(countersMap.get("outUnicastPkts").toString()) + Long.valueOf(countersMap.get("outBroadcastPkts").toString()) + Long.valueOf(countersMap.get("outMulticastPkts").toString()) : null;
        this.packetOutError = countersMap.get("outErrors") != null ? Long.valueOf(countersMap.get("outErrors").toString()) : null;
        this.packetOutDiscard = countersMap.get("outDiscards") != null ? Long.valueOf(countersMap.get("outDiscards").toString()) : null;
    }
}

