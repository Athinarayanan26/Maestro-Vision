package com.gsnms.scheduler.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ThresholdsDTO {

    @JsonProperty("warning")
    private Long warning;

    @JsonProperty("error")
    private Long error;

    @JsonProperty("shutdown")
    private Long shutdown;

    public ThresholdsDTO(JSONObject systemInfos) {
        this.warning = systemInfos.has("thermal") ? Long.valueOf(systemInfos.getJSONObject("thermal").getJSONObject("state").getJSONObject("thresholds").get("warning").toString()) : null;
        this.error = systemInfos.has("thermal") ? Long.valueOf(systemInfos.getJSONObject("thermal").getJSONObject("state").getJSONObject("thresholds").get("error").toString()) : null;
        this.shutdown = systemInfos.has("thermal") ? Long.valueOf(systemInfos.getJSONObject("thermal").getJSONObject("state").getJSONObject("thresholds").get("shutdown").toString()) : null;
    }
}
