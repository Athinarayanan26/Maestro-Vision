package com.gsnms.scheduler.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OcnosStateDTO {

    @JsonProperty("logical")
    private String logical;

    @JsonProperty("last-change")
    private Long lastChange;

    @JsonProperty("oper-status")
    private String operStatus;

    @JsonProperty("admin-status")
    private String adminStatus;

    @JsonProperty("ifindex")
    private Long ifindex;

    private OcnosCountersDTO countersDTO;

    public OcnosStateDTO(JSONObject object, OcnosCountersDTO ocnosCountersDTO) {
        if (object.has("state")) {
            JSONObject jsonObject = object.getJSONObject("state");
            this.logical = jsonObject.get("logical").toString();
            this.lastChange = Long.valueOf(jsonObject.get("last-change").toString());
            this.operStatus = jsonObject.get("oper-status").toString();
            this.adminStatus = jsonObject.get("admin-status").toString();
            this.ifindex = Long.valueOf(jsonObject.get("ifindex").toString());
        }
        this.countersDTO = ocnosCountersDTO;
    }
}
