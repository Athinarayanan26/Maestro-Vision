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

    public UserResponseDTO(JSONObject user) {
        this.username = user.optString("user_name", "");
        this.role = user.optString("role", "");
    }
}
