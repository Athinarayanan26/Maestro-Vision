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
        this.rpm = systemInfos.has("fan") ? Long.valueOf(systemInfos.getJSONObject("fan").getJSONObject("state").get("rpm").toString()) : null;
        this.percentage = systemInfos.has("fan") ? Long.valueOf(systemInfos.getJSONObject("fan").getJSONObject("state").get("percentage").toString()) : null;
        this.fanState = systemInfos.has("fan") ? systemInfos.getJSONObject("fan").getJSONObject("state").get("fan-state").toString() : null;
        this.direction = systemInfos.has("fan") ? systemInfos.getJSONObject("fan").getJSONObject("state").get("direction").toString() : null;
        this.fanStatus = systemInfos.has("fan") ? systemInfos.getJSONObject("fan").getJSONObject("state").get("status").toString() : null;
    }
}
