package com.gsnms.scheduler.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SonicCounterDTO {

    @JsonProperty("in-octets")
    private Long inOctets;

    @JsonProperty("in-unicast-pkts")
    private Long inUnicastPkts;

    @JsonProperty("in-broadcast-pkts")
    private Long inBroadcastPkts;

    @JsonProperty("in-multicast-pkts")
    private Long inMulticastPkts;

    @JsonProperty("in-discards")
    private Long inDiscards;

    @JsonProperty("in-errors")
    private Long inErrors;

    @JsonProperty("in-unknown-protos")
    private Long inUnknownProtos;

    @JsonProperty("out-octets")
    private Long outOctets;

    @JsonProperty("out-unicast-pkts")
    private Long outUnicastPkts;

    @JsonProperty("out-broadcast-pkts")
    private Long outBroadcastPkts;

    @JsonProperty("out-multicast-pkts")
    private Long outMulticastPkts;

    @JsonProperty("out-discards")
    private Long outDiscards;

    @JsonProperty("out-errors")
    private Long outErrors;

}
