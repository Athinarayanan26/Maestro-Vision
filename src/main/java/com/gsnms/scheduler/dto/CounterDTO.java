package com.gsnms.scheduler.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import com.fasterxml.jackson.annotation.JsonProperty;
import org.json.JSONObject;

import java.util.List;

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

    public CounterDTO(JSONObject interfaces, EthernetDTO ethernet) {
        if (interfaces.has("state")) {
            JSONObject object = interfaces.getJSONObject("state").getJSONObject("counters");
            this.inOctets = object.has("in-octets") ? Long.valueOf(object.get("in-octets").toString()) : null;
            this.inUnicastPkts = object.has("in-unicast-pkts") ? Long.valueOf(object.get("in-unicast-pkts").toString()) : null;
            this.inBroadcastPkts = object.has("in-broadcast-pkts") ? Long.valueOf(object.get("in-broadcast-pkts").toString()) : null;
            this.inMulticastPkts = object.has("in-broadcast-pkts") ? Long.valueOf(object.get("in-multicast-pkts").toString()) : null;
            this.inDiscards = object.has("in-broadcast-pkts") ? Long.valueOf(object.get("in-discards").toString()) : null;
            this.inErrors = object.has("in-broadcast-pkts") ? Long.valueOf(object.get("in-errors").toString()) : null;
            this.inUnknownProtos = object.has("in-broadcast-pkts") ? Long.valueOf(object.get("in-unknown-protos").toString()) : null;
            this.outOctets = object.has("in-broadcast-pkts") ? Long.valueOf(object.get("out-octets").toString()) : null;
            this.outUnicastPkts = object.has("in-broadcast-pkts") ? Long.valueOf(object.get("out-unicast-pkts").toString()) : null;
            this.outBroadcastPkts = object.has("in-broadcast-pkts") ? Long.valueOf(object.get("out-broadcast-pkts").toString()) : null;
            this.outMulticastPkts = object.has("in-broadcast-pkts") ? Long.valueOf(object.get("out-multicast-pkts").toString()) : null;
            this.outDiscards = object.has("in-broadcast-pkts") ? Long.valueOf(object.get("out-discards").toString()) : null;
            this.outErrors = object.has("in-broadcast-pkts") ? Long.valueOf(object.get("out-errors").toString()) : null;
            this.ethernet = ethernet;
        }
    }

}
