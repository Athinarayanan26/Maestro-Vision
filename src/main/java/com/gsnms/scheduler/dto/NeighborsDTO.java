package com.gsnms.scheduler.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONArray;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class NeighborsDTO {

    private String id;

    private LldpStateDTO state;

    public NeighborsDTO(JSONObject neighborObj) {
        this.id = neighborObj.has("id") ? neighborObj.get("id").toString() : "";
        this.state = neighborObj.has("state") ? new LldpStateDTO(neighborObj.getJSONObject("state")) : null;
    }

    public static List<NeighborsDTO> getNeignborsList(JSONArray neighborsArray) {
        List<NeighborsDTO> neighborsDTOList = new ArrayList<>();
        for (int i = 0; i < neighborsArray.length(); i++) {
            JSONObject neighborObj = neighborsArray.getJSONObject(i);
            neighborsDTOList.add(new NeighborsDTO(neighborObj));
        }
        return neighborsDTOList;
    }
}
