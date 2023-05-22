package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class UserRequestDTO {

    private String userId;

    private String email;

    private String currentPassword;

    private String newPassword;

    private String phoneNumber;

    private String role;

}
