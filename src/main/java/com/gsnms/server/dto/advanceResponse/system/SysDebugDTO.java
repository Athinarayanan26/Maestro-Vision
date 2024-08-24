package com.gsnms.server.dto.advanceResponse.system;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.Map;

public class SysDebugDTO {
    @JsonProperty(value = "Pre Task")
    private Object pre_tasks;

    public SysDebugDTO(Map<String, Object> stringObjectMap) {
        this.pre_tasks = stringObjectMap.getOrDefault("pre_tasks", "0");
    }

    }
