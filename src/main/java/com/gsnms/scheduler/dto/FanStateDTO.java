package com.gsnms.scheduler.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class FanStateDTO {

    @JsonProperty("rpm")
    private Long rpm;

    @JsonProperty("status")
    private String fanStatus;

    @JsonProperty("percentage")
    private Long percentage;

    @JsonProperty("direction")
    private String direction;

    @JsonProperty("fan-state")
    private String fanState;

    public FanStateDTO(JSONObject systemInfos) {
        if(systemInfos.has("fan")) {
            JSONObject object = systemInfos.getJSONObject("fan").getJSONObject("state");
            this.rpm = Long.valueOf(object.get("rpm").toString());
            this.percentage = Long.valueOf(object.get("percentage").toString());
            this.fanState = object.get("fan-state").toString();
            this.direction = object.get("direction").toString();
            this.fanStatus = object.get("status").toString();
        }
    }
}
