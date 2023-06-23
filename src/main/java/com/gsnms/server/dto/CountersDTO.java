package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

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

    public CountersDTO(JSONObject jsonObject) {
        this.packetIn = Long.valueOf(jsonObject.get("in-unicast-pkts").toString()) + Long.valueOf(jsonObject.get("in-broadcast-pkts").toString()) + Long.valueOf(jsonObject.get("in-multicast-pkts").toString());
        this.packetInError = Long.valueOf(jsonObject.get("in-errors").toString());
        this.packetInDiscard = Long.valueOf(jsonObject.get("in-discards").toString());
        this.packetOut = Long.valueOf(jsonObject.get("out-unicast-pkts").toString()) + Long.valueOf(jsonObject.get("out-broadcast-pkts").toString()) + Long.valueOf(jsonObject.get("out-multicast-pkts").toString());
        this.packetOutError = Long.valueOf(jsonObject.get("out-errors").toString());
        this.packetOutDiscard = Long.valueOf(jsonObject.get("out-discards").toString());
    }

    public CountersDTO(CounterDTO counterDTO) {
            this.packetIn = counterDTO.getInUnicastPkts() + counterDTO.getInBroadcastPkts() + counterDTO.getInMulticastPkts();
            this.packetInError = counterDTO.getInErrors();
            this.packetInDiscard = counterDTO.getInDiscards();
            this.packetOut = counterDTO.getOutUnicastPkts() + counterDTO.getOutBroadcastPkts() + counterDTO.getOutMulticastPkts();
            this.packetOutError = counterDTO.getOutErrors();
            this.packetOutDiscard = counterDTO.getOutDiscards();
        }
    }

