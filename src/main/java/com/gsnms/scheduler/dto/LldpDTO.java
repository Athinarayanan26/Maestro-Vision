package com.gsnms.scheduler.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class LldpDTO {

    private String name;

    private LldpStateDTO state;

    public LldpDTO(JSONObject lldpObject, List<LldpStateDTO> state) {
        this.name = lldpObject.get("name").toString();
        this.state = state.get(0);
    }
}
