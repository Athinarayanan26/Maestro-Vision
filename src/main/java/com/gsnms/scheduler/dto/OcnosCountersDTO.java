package com.gsnms.scheduler.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OcnosCountersDTO {

    @JsonProperty("last-clear")
    private String lastClear;

    @JsonProperty("out-errors")
    private String outErrors;

    @JsonProperty("out-discards")
    private String outDiscards;

    @JsonProperty("out-multicast-pkts")
    private String outMulticastPkts;

    @JsonProperty("out-broadcast-pkts")
    private String outBroadcastPkts;

    @JsonProperty("out-unicast-pkts>")
    private String outUnicastPkts;

    @JsonProperty("out-pkts")
    private String outPkts;

    @JsonProperty("out-octets")
    private String outOctets;

    @JsonProperty("in-fcs-errors")
    private String inFcsErrors;

    @JsonProperty("in-errors")
    private String inErrors;

    @JsonProperty("in-discards")
    private String inDiscards;

    @JsonProperty("in-multicast-pkts")
    private String inMulticastPkts;

    @JsonProperty("in-broadcast-pkts")
    private String inBroadcastPkts;

    @JsonProperty("in-unicast-pkts")
    private String inUnicastPkts;

    @JsonProperty("in-pkts")
    private String inPkts;

    @JsonProperty("in-octets")
    private String inOctets;

    public OcnosCountersDTO(JSONObject object) {
        if (object.has("state")) {
            JSONObject jsonObject = object.getJSONObject("state").getJSONObject("counters");
            this.lastClear = jsonObject.get("last-clear").toString();
            this.outErrors = jsonObject.get("out-errors").toString();
            this.outDiscards = jsonObject.get("out-discards").toString();
            this.outMulticastPkts = jsonObject.get("out-multicast-pkts").toString();
            this.outBroadcastPkts = jsonObject.get("out-broadcast-pkts").toString();
            this.outUnicastPkts = jsonObject.get("out-unicast-pkts").toString();
            this.outPkts = jsonObject.get("out-pkts").toString();
            this.outOctets = jsonObject.get("out-octets").toString();
            this.inFcsErrors = jsonObject.get("in-fcs-errors").toString();
            this.inErrors = jsonObject.get("in-errors").toString();
            this.inDiscards = jsonObject.get("in-discards").toString();
            this.inMulticastPkts = jsonObject.get("in-multicast-pkts").toString();
            this.inBroadcastPkts = jsonObject.get("in-broadcast-pkts").toString();
            this.inUnicastPkts = jsonObject.get("in-unicast-pkts").toString();
            this.inPkts = jsonObject.get("in-pkts").toString();
            this.inOctets = jsonObject.get("in-octets").toString();
        }
    }
}
