package com.gsnms.server.dto.advanceResponse.interfaces;


import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.gsnms.server.utils.AdvanceCommonUtils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashMap;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor

public class InterfaceIntfConfigListDTO {

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String id;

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

    public Object toMap() {
        Map<String, Object> map = new HashMap<>();
        map.put("mode", this.mode);  // converting field back to map key
        map.put("fec", this.fec);
        map.put("speed", this.speed);
        return map;

    }
}
