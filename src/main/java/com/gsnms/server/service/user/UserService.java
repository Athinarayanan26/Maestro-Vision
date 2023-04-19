package com.gsnms.server.service.user;

import com.gsnms.server.dto.BaseResponseDTO;
import com.gsnms.server.dto.UserRequestDTO;
import com.gsnms.server.dto.UserResponseDTO;
import com.gsnms.server.entity.UserEntity;
import org.springframework.http.ResponseEntity;

import java.util.List;

public interface UserService {

    ResponseEntity<List<UserResponseDTO>> getUsers();

    ResponseEntity<Object> getUserById(String userId);

    ResponseEntity<Object> updateUser(UserRequestDTO userRequestDTO);

    ResponseEntity<BaseResponseDTO> deleteUserById(String userId);
}
