package com.gsnms.server.dto.advanceResponse.system;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;


public class SystemModeDTO {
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

}
