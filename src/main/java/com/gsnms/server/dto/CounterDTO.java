package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;



@Data
@AllArgsConstructor
@NoArgsConstructor
public class CounterDTO {

    private Long inOctets;

    private Long inUnicastPkts;

    private Long inBroadcastPkts;

    private Long inMulticastPkts;

    private Long inDiscards;

    private Long inErrors;

    private Long inUnknownProtos;

    private Long outOctets;

    private Long outUnicastPkts;

    private Long outBroadcastPkts;

    private Long outMulticastPkts;

    private Long outDiscards;

    private Long outErrors;

    private EthernetDTO ethernet;


}
