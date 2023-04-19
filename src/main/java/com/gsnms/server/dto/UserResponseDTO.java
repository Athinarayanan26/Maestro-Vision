package com.gsnms.server.dto;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.gsnms.server.entity.RoleEnum;
import com.gsnms.server.entity.UserEntity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Date;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class UserResponseDTO {

    private String userId;

    private String email;

    private String username;

    private String phoneNumber;

    @JsonFormat(pattern = "yyyy-MM-dd")
    private Date createdDate;

    private List<RoleEnum> roles;

    public UserResponseDTO(UserEntity userEntity) {
        this.userId = userEntity.getId();
        this.email = userEntity.getEmail();
        this.username = userEntity.getUsername();
        this.phoneNumber = userEntity.getPhoneNumber();
        this.roles = userEntity.getRoles();
        this.createdDate = userEntity.getCreatedDate();
    }
}
