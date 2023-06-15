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
        if(systemInfos.has("piu")) {
            this.piuStatus = systemInfos.getJSONObject("piu").getJSONObject("state").get("status").toString();
            this.piuType = systemInfos.getJSONObject("piu").getJSONObject("state").get("piu-type").toString();
            this.cfp2Presence = systemInfos.getJSONObject("piu").getJSONObject("state").get("cfp2-presence").toString();
        }
    }
}
