package com.gsnms.server.controller;

import com.gsnms.server.dto.DeviceDTO;
import com.gsnms.server.dto.UserRequestDTO;
import com.gsnms.server.entity.DeviceEntity;
import com.gsnms.server.entity.UserEntity;
import com.gsnms.server.service.user.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/user")
public class UserController {

    @Autowired
    private UserService userService;

    @PostMapping
    public ResponseEntity<String> registerUser(@RequestBody UserRequestDTO requestDTO) {
        return userService.registerUser(requestDTO);
    }

    @GetMapping
    public ResponseEntity<Iterable<UserEntity>> getUsers() {
        return userService.getUsers();
    }

    @GetMapping("/{userId}")
    public ResponseEntity<UserEntity> getUserById(@PathVariable String userId) {
        return userService.getUserById(userId);
    }
}
