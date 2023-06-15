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
}
