package com.gsnms.server.dto;

import com.gsnms.server.entity.RoleEnum;
import com.gsnms.server.entity.UsersEntity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.UUID;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class JwtResponse {

	private String token;
	private String type = "Bearer";
	private String refreshToken;
	private String id;
	private String username;
	private String email;
	private List<RoleEnum> roles;

	public JwtResponse(String token, UsersEntity usersEntity) {
		this.token = token;
		this.id = UUID.randomUUID().toString();
		this.username = usersEntity.getUsername();
		this.email = usersEntity.getEmail() != null ? usersEntity.getEmail() : null;
		this.roles = usersEntity.getRoles();
	}
}
