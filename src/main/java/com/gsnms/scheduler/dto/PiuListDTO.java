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
public class PiuListDTO {

    @JsonProperty("name")
    private String name;

    @JsonProperty("type")
    private String type;

    private PiuDTO piu;

    public PiuListDTO(JSONObject systemInfos, List<PiuDTO> piu) {
        this.name = systemInfos.get("name").toString();
        this.type = systemInfos.has("state") ? systemInfos.getJSONObject("state").get("type").toString() : null;
        this.piu = piu.get(0);
    }
}
