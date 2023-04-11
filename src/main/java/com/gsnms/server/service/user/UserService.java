package com.gsnms.server.service.user;

import com.gsnms.server.dto.UserRequestDTO;
import com.gsnms.server.entity.UserEntity;
import org.springframework.http.ResponseEntity;

public interface UserService {

    ResponseEntity<String> registerUser(UserRequestDTO requestDTO);

    ResponseEntity<Iterable<UserEntity>> getUsers();

    ResponseEntity<UserEntity> getUserById(String userId);
}
