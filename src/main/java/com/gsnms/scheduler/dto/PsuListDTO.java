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
public class PsuListDTO {

    @JsonProperty("name")
    private String name;

    @JsonProperty("type")
    private String type;

    PsuDTO psu;

    public PsuListDTO(JSONObject systemInfos, List<PsuDTO> psu) {
        this.name = systemInfos.get("name").toString();
        this.type = systemInfos.has("state") ? systemInfos.getJSONObject("state").get("type").toString() : null;
        this.psu = psu.get(0);

    }
}
