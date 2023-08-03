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
        this.inBroadcastPkts = counters.has("in-broadcast-pkts") ? counters.getString("in-broadcast-pkts") : null;
        this.inDiscards = counters.has("in-discards") ? counters.getString("in-discards") : null;
        this.inErrors = counters.has("in-errors") ? counters.getString("in-errors") : null;
        this.inMulticastPkts = counters.has("in-multicast-pkts") ? counters.getString("in-multicast-pkts") : null;
        this.inOctets = counters.has("in-octets") ? counters.getString("in-octets") : null;
        this.inUnicastPkts = counters.has("in-unicast-pkts") ? counters.get("in-unicast-pkts").toString() : null;
        this.inUnknownProtos = counters.has("in-unknown-protos") ? counters.getString("in-unknown-protos") : null;
        this.outBroadcastPkts = counters.has("out-broadcast-pkts") ? counters.getString("out-broadcast-pkts") : null;
        this.outDiscards = counters.has("out-discards") ? counters.getString("out-discards") : null;
        this.outErrors = counters.has("out-errors") ? counters.getString("out-errors") : null;
        this.outMulticastPkts = counters.has("out-multicast-pkts") ? counters.getString("out-multicast-pkts") : null;
        this.outOctets = counters.has("out-octets") ? counters.getString("out-octets") : null;
        this.outUnicastPkts = counters.has("out-unicast-pkts") ? counters.getString("out-unicast-pkts") : null;
    }

}
