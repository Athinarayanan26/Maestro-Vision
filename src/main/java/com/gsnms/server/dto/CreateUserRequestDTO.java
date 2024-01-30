package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CreateUserRequestDTO {

    private String deviceId;

    private String username;

    private String password;

    private String role;

    private String email;

    private String phoneNumber;

    private Boolean isUpdate;

    private String newPassword;
}