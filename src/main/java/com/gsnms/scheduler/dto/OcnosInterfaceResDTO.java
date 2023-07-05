package com.gsnms.scheduler.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OcnosInterfaceResDTO {

    private String name;

    private OcnosStateDTO stateDTO;

    public OcnosInterfaceResDTO(JSONObject object, OcnosStateDTO stateDTO) {
        this.name = object.get("name").toString();
        this.stateDTO = stateDTO;
    }
}
