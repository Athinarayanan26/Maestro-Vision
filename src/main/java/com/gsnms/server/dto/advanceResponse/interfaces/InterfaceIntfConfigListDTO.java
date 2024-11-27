package com.gsnms.server.dto.advanceResponse.interfaces;


import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;

import java.util.Map;

public class InterfaceIntfConfigListDTO {

    @JsonProperty(value = "Fec")
    private String fec;

    @JsonProperty(value = "Mode")
    private String mode;

    @JsonProperty(value = "Speed")
    private Object speed;

    public InterfaceIntfConfigListDTO(Map<String, Object> jsonObject) {





        AdvanceCommonUtils advanceCommonUtils = new AdvanceCommonUtils();
        this.mode = jsonObject.containsKey("mode") ? advanceCommonUtils.convertToString(jsonObject.get("mode")) : "";
        this.fec = jsonObject.containsKey("fec") ? advanceCommonUtils.convertToString(jsonObject.get("fec")) : "";
        this.speed = jsonObject.getOrDefault("speed", "");

    }
}
