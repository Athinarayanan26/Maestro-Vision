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
        if(systemInfos.has("thermal")) {
            JSONObject object = systemInfos.getJSONObject("thermal").getJSONObject("state").getJSONObject("thresholds");
            this.warning = Long.valueOf(object.get("warning").toString());
            this.error = Long.valueOf(object.get("error").toString());
            this.shutdown = Long.valueOf(object.get("shutdown").toString());
        }
    }
}
