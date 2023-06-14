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
        this.inOctets = interfaces.has("state") ? Long.valueOf(interfaces.getJSONObject("state").getJSONObject("counters").get("in-octets").toString()) : null;
        this.inUnicastPkts = interfaces.has("state") ? Long.valueOf(interfaces.getJSONObject("state").getJSONObject("counters").get("in-unicast-pkts").toString()) : null;
        this.inBroadcastPkts = interfaces.has("state") ? Long.valueOf(interfaces.getJSONObject("state").getJSONObject("counters").get("in-broadcast-pkts").toString()) : null;
        this.inMulticastPkts = interfaces.has("state") ? Long.valueOf(interfaces.getJSONObject("state").getJSONObject("counters").get("in-multicast-pkts").toString()) : null;
        this.inDiscards = interfaces.has("state") ? Long.valueOf(interfaces.getJSONObject("state").getJSONObject("counters").get("in-discards").toString()) : null;
        this.inErrors = interfaces.has("state") ? Long.valueOf(interfaces.getJSONObject("state").getJSONObject("counters").get("in-errors").toString()) : null;
        this.inUnknownProtos = interfaces.has("state") ? Long.valueOf(interfaces.getJSONObject("state").getJSONObject("counters").get("in-unknown-protos").toString()) : null;
        this.outOctets = interfaces.has("state") ? Long.valueOf(interfaces.getJSONObject("state").getJSONObject("counters").get("out-octets").toString()) : null;
        this.outUnicastPkts = interfaces.has("state") ? Long.valueOf(interfaces.getJSONObject("state").getJSONObject("counters").get("out-unicast-pkts").toString()) : null;
        this.outBroadcastPkts = interfaces.has("state") ? Long.valueOf(interfaces.getJSONObject("state").getJSONObject("counters").get("out-broadcast-pkts").toString()) : null;
        this.outMulticastPkts = interfaces.has("state") ? Long.valueOf(interfaces.getJSONObject("state").getJSONObject("counters").get("out-multicast-pkts").toString()) : null;
        this.outDiscards = interfaces.has("state") ? Long.valueOf(interfaces.getJSONObject("state").getJSONObject("counters").get("out-discards").toString()) : null;
        this.outErrors = interfaces.has("state") ? Long.valueOf(interfaces.getJSONObject("state").getJSONObject("counters").get("out-errors").toString()) : null;
        this.ethernet = ethernet.get(0);
    }
}
