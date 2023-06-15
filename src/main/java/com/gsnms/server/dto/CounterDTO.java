package com.gsnms.server.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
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

    public CounterDTO(List<CounterDTO> counters) {

    }
}
