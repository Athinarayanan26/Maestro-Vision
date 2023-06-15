package com.gsnms.server.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.dto.CounterDTO;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

import java.util.List;


@Data
@AllArgsConstructor
@NoArgsConstructor
public class StateDTO {

    private String name;

    private String operationStatus;

    private String adminStatus;

    private String lanes;

    private String alias;

    private CounterDTO counters;

    public StateDTO(Boolean adminStatus) {
        this.adminStatus= adminStatus ? "up" : "down";
    }
}
