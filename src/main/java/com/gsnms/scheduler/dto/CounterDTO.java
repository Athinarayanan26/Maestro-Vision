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

    public CounterDTO(JSONObject interfaces, List<EthernetDTO> ethernet) {
        if (interfaces.has("state")) {
            JSONObject object = interfaces.getJSONObject("state").getJSONObject("counters");
            this.inOctets = Long.valueOf(object.get("in-octets").toString());
            this.inUnicastPkts = Long.valueOf(object.get("in-unicast-pkts").toString());
            this.inBroadcastPkts = Long.valueOf(object.get("in-broadcast-pkts").toString());
            this.inMulticastPkts = Long.valueOf(object.get("in-multicast-pkts").toString());
            this.inDiscards = Long.valueOf(object.get("in-discards").toString());
            this.inErrors = Long.valueOf(object.get("in-errors").toString());
            this.inUnknownProtos = Long.valueOf(object.get("in-unknown-protos").toString());
            this.outOctets = Long.valueOf(object.get("out-octets").toString());
            this.outUnicastPkts = Long.valueOf(object.get("out-unicast-pkts").toString());
            this.outBroadcastPkts = Long.valueOf(object.get("out-broadcast-pkts").toString());
            this.outMulticastPkts = Long.valueOf(object.get("out-multicast-pkts").toString());
            this.outDiscards = Long.valueOf(object.get("out-discards").toString());
            this.outErrors = Long.valueOf(object.get("out-errors").toString());
            this.ethernet = ethernet.get(0);
        }
    }

    public CounterDTO(JSONObject counters) {
        this.inUnknownProtos = counters.has("in-unknown-protos") ? Long.valueOf(counters.getString("in-unknown-protos")) : 0;
        this.outBroadcastPkts = counters.has("out-broadcast-pkts") ? Long.valueOf(counters.getString("out-broadcast-pkts")) : 0;
        this.outMulticastPkts = counters.has("out-multicast-pkts") ? Long.valueOf(counters.getString("out-multicast-pkts")) : 0;
        this.outDiscards = counters.has("out-discards") ? Long.valueOf(counters.getString("out-discards")) : 0;
        this.inBroadcastPkts = counters.has("in-broadcast-pkts") ? Long.valueOf(counters.getString("in-broadcast-pkts")) : 0;
        this.outUnicastPkts = counters.has("out-unicast-pkts") ? Long.valueOf(counters.getString("out-unicast-pkts")) : 0;
        this.outOctets = counters.has("out-octets") ? Long.valueOf(counters.getString("out-octets")) : 0;
        this.inOctets = counters.has("in-octets") ? Long.valueOf(counters.getString("in-octets")) : 0;
        this.inMulticastPkts = counters.has("in-multicast-pkts") ? Long.valueOf(counters.getString("in-multicast-pkts")) : 0;
        this.inErrors = counters.has("in-errors") ? Long.valueOf(counters.getString("in-errors")) : 0;
        this.inUnicastPkts = counters.has("in-unicast-pkts") ? Long.valueOf(counters.getString("in-unicast-pkts")) : 0;
        this.outErrors = counters.has("out-errors") ? Long.valueOf(counters.getString("out-errors")) : 0;
    }
}
