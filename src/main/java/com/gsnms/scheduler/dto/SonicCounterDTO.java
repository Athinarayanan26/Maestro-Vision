package com.gsnms.scheduler.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SonicCounterDTO {

    @JsonProperty("in-octets")
    private String inOctets;

    @JsonProperty("in-unicast-pkts")
    private String inUnicastPkts;

    @JsonProperty("in-broadcast-pkts")
    private String inBroadcastPkts;

    @JsonProperty("in-multicast-pkts")
    private String inMulticastPkts;

    @JsonProperty("in-discards")
    private String inDiscards;

    @JsonProperty("in-errors")
    private String inErrors;

    @JsonProperty("in-unknown-protos")
    private String inUnknownProtos;

    @JsonProperty("out-octets")
    private String outOctets;

    @JsonProperty("out-unicast-pkts")
    private String outUnicastPkts;

    @JsonProperty("out-broadcast-pkts")
    private String outBroadcastPkts;

    @JsonProperty("out-multicast-pkts")
    private String outMulticastPkts;

    @JsonProperty("out-discards")
    private String outDiscards;

    @JsonProperty("out-errors")
    private String outErrors;

    public SonicCounterDTO(JSONObject counters) {
        this.inBroadcastPkts = counters.has("in-broadcast-pkts") ? counters.get("in-broadcast-pkts").toString() : null;
        this.inDiscards = counters.has("in-discards") ? counters.get("in-discards").toString() : null;
        this.inErrors = counters.has("in-errors") ? counters.get("in-errors").toString() : null;
        this.inMulticastPkts = counters.has("in-multicast-pkts") ? counters.get("in-multicast-pkts").toString() : null;
        this.inOctets = counters.has("in-octets") ? counters.get("in-octets").toString() : null;
        this.inUnicastPkts = counters.has("in-unicast-pkts") ? counters.get("in-unicast-pkts").toString() : null;
        this.inUnknownProtos = counters.has("in-unknown-protos") ? counters.get("in-unknown-protos").toString() : null;
        this.outBroadcastPkts = counters.has("out-broadcast-pkts") ? counters.get("out-broadcast-pkts").toString() : null;
        this.outDiscards = counters.has("out-discards") ? counters.get("out-discards").toString() : null;
        this.outErrors = counters.has("out-errors") ? counters.get("out-errors").toString() : null;
        this.outMulticastPkts = counters.has("out-multicast-pkts") ? counters.get("out-multicast-pkts").toString() : null;
        this.outOctets = counters.has("out-octets") ? counters.get("out-octets").toString() : null;
        this.outUnicastPkts = counters.has("out-unicast-pkts") ? counters.get("out-unicast-pkts").toString() : null;
    }

}
