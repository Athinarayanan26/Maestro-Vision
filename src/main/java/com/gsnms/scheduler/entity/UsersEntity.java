package com.gsnms.scheduler.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import com.gsnms.scheduler.dto.UserResponseDTO;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

import java.util.*;

@Document(collection = "users")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class UsersEntity {

    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String email;

    private String username;

    private String phoneNumber;

    private Date createdDate;

    private Date lastLoginInfo;

    private List<RoleEnum> roles;

    private Boolean isCli;

    private String deviceId;

    public UsersEntity(UserResponseDTO userResponseDTO) {
        this.username = userResponseDTO.getUsername();
        this.roles = Arrays.asList(userResponseDTO.getRole().equalsIgnoreCase("read-write") ? RoleEnum.ROLE_ADMIN : RoleEnum.ROLE_USER);
        this.deviceId = userResponseDTO.getDeviceId();
    }
    public void updateFromDTO(UserResponseDTO dto) {
        if (dto != null) {
            this.username = dto.getUsername();
            this.deviceId = dto.getDeviceId();
            // Update other fields as necessary
            // For example:
            // this.someField = dto.getSomeField();
        }
    }
}