package com.gsnms.server.controller;

import com.gsnms.server.dto.CreateUserRequestDTO;
import com.gsnms.server.dto.UserRequestDTO;
import com.gsnms.server.dto.UserResponseDTO;
import com.gsnms.server.service.user.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/user")
public class UserController {

    @Autowired
    private UserService userService;

    @GetMapping
    public ResponseEntity<List<UserResponseDTO>> getUsers() {
        return userService.getUsers();
    }

    @GetMapping("/{userId}")
    public ResponseEntity<Object> getUserById(@PathVariable String userId) {
        return userService.getUserById(userId);
    }

    @PutMapping
    public ResponseEntity<Object> updateUser(@RequestBody UserRequestDTO userRequestDTO) {
        return userService.updateUser(userRequestDTO);
    }

    @DeleteMapping("/{userId}")
    public ResponseEntity<Object> deleteUserById(@PathVariable String userId) {
        return userService.deleteUserById(userId);
    }

    @PostMapping("/create")
    public ResponseEntity<Object> createUser(@RequestBody CreateUserRequestDTO createUserRequestDTO) {
        return userService.createUser(createUserRequestDTO);
    }

    @DeleteMapping("/delete")
    public ResponseEntity<Object> deleteUser(@RequestBody CreateUserRequestDTO createUserRequestDTO) {
        return userService.deleteUser(createUserRequestDTO);
    }

    @PostMapping("/deviceId")
    public ResponseEntity<Object> getUsersByDeviceId(@RequestBody CreateUserRequestDTO createUserRequestDTO) {
        return userService.getUsersByDeviceId(createUserRequestDTO.getDeviceId());
    }

}