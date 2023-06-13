package com.gsnms.scheduler.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class PsuStateDTO {

    @JsonProperty("psu-state")
    private String psuState;

    @JsonProperty("status")
    private String psuStatus;

    @JsonProperty("model")
    private String model;

    @JsonProperty("serial")
    private String serial;

    @JsonProperty("input-voltage")
    private Long inputVoltage;

    @JsonProperty("output-voltage")
    private Long outputVoltage;

    @JsonProperty("input-current")
    private Long inputCurrent;

    @JsonProperty("output-current")
    private Long outputCurrent;

    @JsonProperty("input-power")
    private Long inputPower;

    @JsonProperty("output-power")
    private Long outputPower;

    public PsuStateDTO(JSONObject systemInfos) {
        this.psuState = systemInfos.has("psu") ? systemInfos.getJSONObject("psu").getJSONObject("state").get("psu-state").toString() : null;
        this.psuStatus = systemInfos.has("psu") ? systemInfos.getJSONObject("psu").getJSONObject("state").get("status").toString() : null;
        this.model = systemInfos.has("psu") ? systemInfos.getJSONObject("psu").getJSONObject("state").get("model").toString() : null;
        this.serial = systemInfos.has("psu") ? systemInfos.getJSONObject("psu").getJSONObject("state").get("serial").toString() : null;
        this.inputVoltage = systemInfos.has("psu") ? Long.valueOf(systemInfos.getJSONObject("psu").getJSONObject("state").get("input-voltage").toString()) : null;
        this.outputVoltage = systemInfos.has("psu") ? Long.valueOf(systemInfos.getJSONObject("psu").getJSONObject("state").get("output-voltage").toString()) : null;
        this.inputCurrent = systemInfos.has("psu") ? Long.valueOf(systemInfos.getJSONObject("psu").getJSONObject("state").get("input-current").toString()) : null;
        this.outputCurrent = systemInfos.has("psu") ? Long.valueOf(systemInfos.getJSONObject("psu").getJSONObject("state").get("output-current").toString()) : null;
        this.inputPower = systemInfos.has("psu") ? Long.valueOf(systemInfos.getJSONObject("psu").getJSONObject("state").get("input-power").toString()) : null;
        this.outputPower = systemInfos.has("psu") ? Long.valueOf(systemInfos.getJSONObject("psu").getJSONObject("state").get("output-power").toString()) : null;
    }
}
