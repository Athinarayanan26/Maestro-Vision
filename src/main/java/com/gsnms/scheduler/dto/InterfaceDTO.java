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
public class InterfaceDTO {

    @JsonProperty("name")
    private String name;

    private StateDTO state;

    public InterfaceDTO(JSONObject interfacesObject, List<StateDTO> state) {
        this.name = interfacesObject.get("name").toString();
        this.state = state.get(0);
    }
}
