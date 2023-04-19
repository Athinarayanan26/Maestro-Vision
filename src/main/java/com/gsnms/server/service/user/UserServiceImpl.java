package com.gsnms.server.service.user;

import com.gsnms.server.dto.UserRequestDTO;
import com.gsnms.server.entity.RoleEntity;
import com.gsnms.server.entity.UserEntity;
import com.gsnms.server.repository.RoleRepository;
import com.gsnms.server.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.Arrays;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RoleRepository roleRepository;

    private static final Logger LOGGER = LoggerFactory.getLogger(UserServiceImpl.class);

    @Override
    public ResponseEntity<String> registerUser(UserRequestDTO requestDTO) {
        UserEntity userEntity = new UserEntity();
        try {
            userEntity.setUsername(requestDTO.getUsername());
            userEntity.setPassword(requestDTO.getPassword()); // Need to add encryption
            userEntity.setRoles(Arrays.asList(requestDTO.getRole()));
            userRepository.save(userEntity);
        } catch (Exception e) {
            LOGGER.error(e.getMessage(), e);
        }
        return null;
    }

    @Override
    public ResponseEntity<Iterable<UserEntity>> getUsers() {
        return ResponseEntity.ok(userRepository.findAll());
    }

    @Override
    public ResponseEntity<UserEntity> getUserById(String userId) {
        return ResponseEntity.ok(userRepository.findById(userId).get());
    }

    private RoleEntity getRoleById(String roleId) {
        return roleRepository.findById(roleId).get();
    }
}
