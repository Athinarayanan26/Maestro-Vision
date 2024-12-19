package com.gsnms.scheduler.dto;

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

    private String description;

    public MapResponseDTO(JSONObject jsonObject) {
        this.mapId = jsonObject.getString("map_id");
        this.from = jsonObject.has("from") ? jsonObject.getString("from") : null;
        this.to = jsonObject.has("to") ? jsonObject.getString("to") : null;
        this.pushVlan = jsonObject.has("push-vlan") ? jsonObject.getString("push-vlan") : null;
        this.description = jsonObject.has("description") ? jsonObject.getString("description") : null;
    }
}
