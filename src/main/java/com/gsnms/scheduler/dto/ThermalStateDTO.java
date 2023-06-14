package com.gsnms.scheduler.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ThermalStateDTO {

    @JsonProperty("status")
    private String status;

    @JsonProperty("temperature")
    private Long temperature;

    ThresholdsDTO thresholds;

    public ThermalStateDTO(JSONObject systemInfos, List<ThresholdsDTO> thresholds) {
        this.status = systemInfos.has("thermal") ? systemInfos.getJSONObject("thermal").getJSONObject("state").get("status").toString() : null;
        this.temperature = systemInfos.has("thermal") ? Long.valueOf(systemInfos.getJSONObject("thermal").getJSONObject("state").get("temperature").toString()) : null;
        this.thresholds = thresholds.get(0);
    }
}
