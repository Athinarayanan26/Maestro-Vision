package com.gsnms.scheduler.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SonicLLDPResponseDTO {

    private String name;

    private List<NeighborsDTO> neighborsList;

    public SonicLLDPResponseDTO(JSONObject lldpObj) {
        this.name = lldpObj.has("name") ? lldpObj.getString("name") : "";
        this.neighborsList = NeighborsDTO.getNeignborsList(lldpObj.getJSONObject("neighbors").getJSONArray("neighbor"));
    }
}
