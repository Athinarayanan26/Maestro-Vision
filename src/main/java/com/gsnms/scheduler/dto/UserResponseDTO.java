package com.gsnms.scheduler.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class UserResponseDTO {

    private String username;

    private String role;

    private String deviceId;

    public UserResponseDTO(JSONObject user, String deviceId) {
        this.username = user.optString("user_name", "");
        this.role = user.optString("role", "");
        this.deviceId = deviceId;
    }
}
