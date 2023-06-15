package com.gsnms.scheduler.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import com.fasterxml.jackson.annotation.JsonProperty;
import org.json.JSONObject;

import java.util.List;


@Data
@AllArgsConstructor
@NoArgsConstructor
public class StateDTO {

    @JsonProperty("name")
    private String name;

    @JsonProperty("operation-status")
    private String operationStatus;

    @JsonProperty("admin-status")
    private String adminStatus;

    @JsonProperty("lanes")
    private String lanes;

    @JsonProperty("alias")
    private String alias;

    private CounterDTO counters;

    public StateDTO(JSONObject interfacesObject, List<CounterDTO> counters) {
        if(interfacesObject.has("state")) {
            this.operationStatus = interfacesObject.getJSONObject("state").get("oper-status").toString();
            this.adminStatus = interfacesObject.getJSONObject("state").get("admin-status").toString();
            this.lanes = interfacesObject.getJSONObject("state").get("lanes").toString();
            this.alias = interfacesObject.getJSONObject("state").get("alias").toString();
        }
        this.counters = counters.get(0);
    }
}
