package com.gsnms.server.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import com.gsnms.server.dto.CreateUserRequestDTO;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.apache.catalina.User;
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

    private String phoneNumber;

    private Date createdDate;

    private Date lastLoginInfo;

    private List<RoleEnum> roles;

    public UsersEntity(String username, String email, String phoneNumber) {
        this.username = username;
        this.email = email;
        this.phoneNumber = phoneNumber;
    }

    public UsersEntity(String username, String email, String phoneNumber, String role) {
        this.username = username;
        this.email = email;
        this.phoneNumber = phoneNumber;
        this.roles = Arrays.asList(role.equalsIgnoreCase("ROLE_ADMIN") ? RoleEnum.ROLE_ADMIN : RoleEnum.ROLE_USER);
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