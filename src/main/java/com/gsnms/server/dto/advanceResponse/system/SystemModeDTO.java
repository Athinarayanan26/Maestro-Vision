package com.gsnms.server.dto.advanceResponse.system;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;


@Data
//@AllArgsConstructor
@NoArgsConstructor

public class SystemModeDTO {
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String deviceId;
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private Boolean isUpdate;
    @JsonProperty(value = "System Mode")
    private Object system_mode;

    public SystemModeDTO(Map<String, Object> stringObjectMap) {
        this.system_mode = stringObjectMap.getOrDefault("system_mode", "");

        if (system_mode instanceof String) {
            String mode = (String) system_mode;
            if (isValidMode(mode)) {
                this.system_mode = mode;
            } else {
                this.system_mode = ""; // or any other default value
            }
        } else {
            this.system_mode = ""; // Default value if not a string or invalid
        }
    }

    private boolean isValidMode(String mode) {
        return "license".equals(mode) || "single".equals(mode) || "cluster".equals(mode);
    }


 /*   // Manually defined getter for system_mode
    public Object getSystemMode() {
        return system_mode;
    }

    public void setSystemMode(Object system_mode) {
        this.system_mode = system_mode;
    }*/
}