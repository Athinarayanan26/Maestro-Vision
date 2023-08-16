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
            this.lastClear = jsonObject.has("last-clear") ? jsonObject.get("last-clear").toString() : null;
            this.outErrors = jsonObject.has("out-errors") ? jsonObject.get("out-errors").toString() : null;
            this.outDiscards = jsonObject.has("out-discards") ? jsonObject.get("out-discards").toString() : null;
            this.outMulticastPkts = jsonObject.has("out-multicast-pkts") ? jsonObject.get("out-multicast-pkts").toString() : null;
            this.outBroadcastPkts = jsonObject.has("out-broadcast-pkts") ? jsonObject.get("out-broadcast-pkts").toString() : null;
            this.outUnicastPkts = jsonObject.has("out-unicast-pkts") ? jsonObject.get("out-unicast-pkts").toString() : null;
            this.outPkts = jsonObject.has("out-pkts") ? jsonObject.get("out-pkts").toString() : null;
            this.outOctets = jsonObject.has("out-octets") ? jsonObject.get("out-octets").toString() : null;
            this.inFcsErrors = jsonObject.has("in-fcs-errors") ? jsonObject.get("in-fcs-errors").toString() : null;
            this.inErrors = jsonObject.has("in-errors") ? jsonObject.get("in-errors").toString() : null;
            this.inDiscards = jsonObject.has("in-discards") ? jsonObject.get("in-discards").toString() : null;
            this.inMulticastPkts = jsonObject.has("in-multicast-pkts") ? jsonObject.get("in-multicast-pkts").toString() : null;
            this.inBroadcastPkts = jsonObject.has("in-broadcast-pkts") ? jsonObject.get("in-broadcast-pkts").toString() : null;
            this.inUnicastPkts = jsonObject.has("in-unicast-pkts") ? jsonObject.get("in-unicast-pkts").toString() : null;
            this.inPkts = jsonObject.has("in-pkts") ? jsonObject.get("in-pkts").toString() : null;
            this.inOctets = jsonObject.has("in-octets") ? jsonObject.get("in-octets").toString() : null;
        }
    }
}
