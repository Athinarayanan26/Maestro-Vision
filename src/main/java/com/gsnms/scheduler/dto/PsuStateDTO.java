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
        if(systemInfos.has("psu")) {
            JSONObject object = systemInfos.getJSONObject("psu").getJSONObject("state");
            this.psuState = object.get("psu-state").toString();
            this.psuStatus = object.get("status").toString();
            this.model = object.get("model").toString();
            this.serial = object.get("serial").toString();
            this.inputVoltage = Long.valueOf(object.get("input-voltage").toString());
            this.outputVoltage = Long.valueOf(object.get("output-voltage").toString());
            this.inputCurrent = Long.valueOf(object.get("input-current").toString());
            this.outputCurrent = Long.valueOf(object.get("output-current").toString());
            this.inputPower = Long.valueOf(object.get("input-power").toString());
            this.outputPower = Long.valueOf(object.get("output-power").toString());
        }
    }
}
