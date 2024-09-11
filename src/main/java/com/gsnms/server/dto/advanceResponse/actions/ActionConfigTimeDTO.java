package com.gsnms.server.dto.advanceResponse.actions;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.Map;

public class ActionConfigTimeDTO {
    @JsonProperty(value = "Switch")
    private Object switchField;
    public ActionConfigTimeDTO(Map<String, Object> obj) {
        this.switchField = obj.getOrDefault("switch", "");
    }
}
