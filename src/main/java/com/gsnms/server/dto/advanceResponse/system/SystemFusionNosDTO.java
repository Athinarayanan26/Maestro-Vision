package com.gsnms.server.dto.advanceResponse.system;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@NoArgsConstructor
public class SystemFusionNosDTO {

    @JsonProperty(value = "Auto_Startup")
    private String Auto_Startup;

    @JsonProperty(value = "Status")
    private String Status;

    public SystemFusionNosDTO(Map<String, Object> stringObjectMap) {
        if (stringObjectMap != null && stringObjectMap.containsKey("FusionNOS")) {
            Map<String, Object> nestedMap = (Map<String, Object>) stringObjectMap.get("FusionNOS");
            this.Auto_Startup = nestedMap.getOrDefault("Auto_Startup", "null").toString();
            this.Status = nestedMap.getOrDefault("Status", "null").toString();
        } else {
            this.Auto_Startup = "null";
            this.Status = "null";
        }
    }
}



