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
public class ThermalListDTO {

    @JsonProperty("name")
    private String name;

    @JsonProperty("type")
    private String type;

    @JsonProperty("description")
    private String description;

    private ThermalDTO thermal;

    public ThermalListDTO(JSONObject systemInfos, List<ThermalDTO> thermalDTOS) {
        this.name = systemInfos.get("name").toString();
        this.type = systemInfos.has("state") ? systemInfos.getJSONObject("state").get("type").toString() : null;
        this.description = systemInfos.has("state") ? systemInfos.getJSONObject("state").get("description").toString() : null;
        this.thermal = thermalDTOS.get(0);
    }
}
