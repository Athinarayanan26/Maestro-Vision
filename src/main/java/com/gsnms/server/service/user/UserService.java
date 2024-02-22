package com.gsnms.server.service.user;

import com.gsnms.server.dto.CreateUserRequestDTO;
import com.gsnms.server.dto.UserRequestDTO;
import com.gsnms.server.dto.UserResponseDTO;
import org.springframework.http.ResponseEntity;

import java.util.List;

public interface UserService {

    ResponseEntity<List<UserResponseDTO>> getUsers();

    ResponseEntity<Object> getUserById(String userId);

    ResponseEntity<Object> updateUser(UserRequestDTO userRequestDTO);

    ResponseEntity<Object> deleteUserById(String userId);

    ResponseEntity<Object> createUser(CreateUserRequestDTO createUserRequestDTO);

    ResponseEntity<Object> deleteUser(CreateUserRequestDTO createUserRequestDTO);

    ResponseEntity<Object> getUsersByDeviceId(String deviceId);
}