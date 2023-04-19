package com.gsnms.server.service.user;

import com.gsnms.server.dto.BaseResponseDTO;
import com.gsnms.server.dto.UserRequestDTO;
import com.gsnms.server.dto.UserResponseDTO;
import com.gsnms.server.entity.RoleEntity;
import com.gsnms.server.entity.UserEntity;
import com.gsnms.server.repository.RoleRepository;
import com.gsnms.server.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RoleRepository roleRepository;

    private static final Logger LOGGER = LoggerFactory.getLogger(UserServiceImpl.class);

    @Override
    public ResponseEntity<List<UserResponseDTO>> getUsers() {
        List<UserResponseDTO> userResponseDTOList = new ArrayList<>();
        Iterable<UserEntity> userEntityIterable = userRepository.findAll();

        if (((Collection<?>)userEntityIterable).size() > 0) {
            userEntityIterable.forEach(userEntity -> {
                userResponseDTOList.add(new UserResponseDTO(userEntity));
            });
        }
        return ResponseEntity.ok(userResponseDTOList);
    }

    @Override
    public ResponseEntity<Object> getUserById(String userId) {
        Optional<UserEntity> userEntityOptional = findUserById(userId);
        if (userEntityOptional.isPresent()) {
            return ResponseEntity.ok(new UserResponseDTO(userEntityOptional.get()));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Given user record is not found", 400));
    }

    @Override
    public ResponseEntity<Object> updateUser(UserRequestDTO userRequestDTO) {
        Optional<UserEntity> userEntityOptional = findUserById(userRequestDTO.getPhoneNumber());
        return null;
    }

    @Override
    public ResponseEntity<BaseResponseDTO> deleteUserById(String userId) {
        userRepository.deleteById(userId);
        return ResponseEntity.ok(new BaseResponseDTO("Given user is deleted", 200));
    }

    public Optional<UserEntity> findUserById(String userId) {
        return userRepository.findById(userId);
    }

}
