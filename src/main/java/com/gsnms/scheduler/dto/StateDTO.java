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
        this.operationStatus = interfacesObject.has("state") ? interfacesObject.getJSONObject("state").get("oper-status").toString() : null;
        this.adminStatus = interfacesObject.has("state") ? interfacesObject.getJSONObject("state").get("admin-status").toString() : null;
        this.lanes = interfacesObject.has("state") ? interfacesObject.getJSONObject("state").get("lanes").toString() : null;
        this.alias = interfacesObject.has("state") ? interfacesObject.getJSONObject("state").get("alias").toString() : null;
        this.counters = counters.get(0);
    }
}
