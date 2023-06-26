package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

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
}

