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
        this.packetIn = Long.valueOf(countersMap.get("inUnicastPkts").toString()) + Long.valueOf(countersMap.get("inBroadcastPkts").toString()) + Long.valueOf(countersMap.get("inMulticastPkts").toString());
        this.packetInError = Long.valueOf(countersMap.get("inErrors").toString());
        this.packetInDiscard = Long.valueOf(countersMap.get("inDiscards").toString());
        this.packetOut = Long.valueOf(countersMap.get("outUnicastPkts").toString()) + Long.valueOf(countersMap.get("outBroadcastPkts").toString()) + Long.valueOf(countersMap.get("outMulticastPkts").toString());
        this.packetOutError = Long.valueOf(countersMap.get("outErrors").toString());
        this.packetOutDiscard = Long.valueOf(countersMap.get("outDiscards").toString());
    }
}

