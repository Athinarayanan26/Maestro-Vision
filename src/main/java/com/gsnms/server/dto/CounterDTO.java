package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;



@Data
@AllArgsConstructor
@NoArgsConstructor
public class CounterDTO {

    private String inOctets;

    private String inUnicastPkts;

    private String inBroadcastPkts;

    private String inMulticastPkts;

    private String inDiscards;

    private String inErrors;

    private String inUnknownProtos;

    private String outOctets;

    private String outUnicastPkts;

    private String outBroadcastPkts;

    private String outMulticastPkts;

    private String outDiscards;

    private String outErrors;

    private EthernetDTO ethernet;

}
