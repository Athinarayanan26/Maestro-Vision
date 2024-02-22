package com.gsnms.server.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import com.gsnms.server.dto.CreateUserRequestDTO;
import com.gsnms.server.dto.SignupRequest;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

import java.util.Arrays;
import java.util.Date;
import java.util.List;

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

    private String password;

    private String phoneNumber;

    private Date createdDate;

    private Date lastLoginInfo;

    private List<RoleEnum> roles;

    private String deviceId;

    private Boolean isCli;

    public UsersEntity(String username, String email, String phoneNumber) {
        this.username = username;
        this.email = email;
        this.phoneNumber = phoneNumber;
    }

    public UsersEntity(String username, String email, String phoneNumber, String role, String deviceId) {
        this.username = username;
        this.email = email;
        this.phoneNumber = phoneNumber;
        this.roles = Arrays.asList(role.equalsIgnoreCase("ROLE_ADMIN") ? RoleEnum.ROLE_ADMIN : RoleEnum.ROLE_USER);
        this.deviceId = deviceId;
    }

    public UsersEntity(SignupRequest signUpRequest, String password) {
        this.username = signUpRequest.getUsername();
        this.email = signUpRequest.getEmail();
        this.password = password;
        this.phoneNumber = signUpRequest.getPhoneNumber();
        this.deviceId = signUpRequest.getDeviceId();
        this.isCli = true;
    }

    public static UsersEntity getUpdatedObject(UsersEntity usersEntity, CreateUserRequestDTO createUserRequestDTO) {
//        if (createUserRequestDTO.getUsername() != null)
//            usersEntity.setUsername(createUserRequestDTO.getUsername());
        if (createUserRequestDTO.getRole() != null)
            usersEntity.setRoles(Arrays.asList(createUserRequestDTO.getRole().equalsIgnoreCase("ROLE_ADMIN") ? RoleEnum.ROLE_ADMIN : RoleEnum.ROLE_USER));
        if (createUserRequestDTO.getEmail() != null)
            usersEntity.setEmail(createUserRequestDTO.getEmail());
        if (createUserRequestDTO.getPhoneNumber() != null)
            usersEntity.setPhoneNumber(createUserRequestDTO.getPhoneNumber());
        return usersEntity;
    }
}