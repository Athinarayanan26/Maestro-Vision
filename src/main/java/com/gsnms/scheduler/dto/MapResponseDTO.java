package com.gsnms.scheduler.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class MapResponseDTO {

    private String mapId;

    private String from;

    private String to;

    private String pushVlan;

    public MapResponseDTO(JSONObject jsonObject) {
        this.mapId = jsonObject.getString("map_id");
        this.from = jsonObject.getString("from");
        this.to = jsonObject.getString("to");
        this.pushVlan = jsonObject.has("push-vlan") ? jsonObject.getString("push-vlan") : null;
    }
}
