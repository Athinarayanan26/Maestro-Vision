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
            this.logical = jsonObject.has("logical") ?  jsonObject.get("logical").toString() : null;
            this.lastChange = jsonObject.has("last-change") ? Long.valueOf(jsonObject.get("last-change").toString()) : null;
            this.operStatus = jsonObject.has("oper-status") ? jsonObject.get("oper-status").toString() : null;
            this.adminStatus = jsonObject.has("admin-status") ? jsonObject.get("admin-status").toString() : null;
            this.ifindex = jsonObject.has("ifindex") ? Long.valueOf(jsonObject.get("ifindex").toString()) : null;
        }
        this.countersDTO = ocnosCountersDTO;
    }
}
