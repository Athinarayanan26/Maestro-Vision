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
public class FanListDTO {

    @JsonProperty("name")
    private String name;

    @JsonProperty("type")
    private String type;

    @JsonProperty("description")
    private String description;

    private FanDTO fan;

    public FanListDTO(JSONObject systemInfos, List<FanDTO> fan) {
        this.name = systemInfos.get("name").toString();
        if(systemInfos.has("state")) {
            this.type = systemInfos.getJSONObject("state").get("type").toString();
            this.description = systemInfos.getJSONObject("state").get("description").toString();
        }
        this.fan = fan.get(0);
    }
}
