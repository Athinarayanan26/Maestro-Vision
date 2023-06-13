package com.gsnms.scheduler.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class PiuStateDTO {

    @JsonProperty("status")
    private String piuStatus;

    @JsonProperty("piu-type")
    private String piuType;

    @JsonProperty("cfp2-presence")
    private String cfp2Presence;

    public PiuStateDTO(JSONObject systemInfos) {
        this.piuStatus = systemInfos.has("piu") ? systemInfos.getJSONObject("piu").getJSONObject("state").get("status").toString() : null;
        this.piuType = systemInfos.has("piu") ? systemInfos.getJSONObject("piu").getJSONObject("state").get("piu-type").toString() : null;
        this.cfp2Presence = systemInfos.has("piu") ? systemInfos.getJSONObject("piu").getJSONObject("state").get("cfp2-presence").toString() : null;
    }
}
