package com.gsnms.server.controller;

import com.gsnms.server.dto.*;
import com.gsnms.server.entity.DevicesEntity;
import com.gsnms.server.entity.RefreshTokenEntity;
import com.gsnms.server.entity.RoleEnum;
import com.gsnms.server.entity.UsersEntity;
import com.gsnms.server.exception.TokenRefreshException;
import com.gsnms.server.repository.DeviceRepository;
import com.gsnms.server.repository.RoleRepository;
import com.gsnms.server.repository.UsersRepository;
import com.gsnms.server.security.jwt.JwtUtils;
import com.gsnms.server.security.services.RefreshTokenService;
import com.gsnms.server.security.services.UserDetailsImpl;
import com.gsnms.server.service.common.CommonService;
import com.gsnms.server.utils.AppUtils;
import com.jcraft.jsch.JSch;
import com.jcraft.jsch.Session;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.Set;
import java.util.stream.Collectors;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private UsersRepository userRepository;

    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    private PasswordEncoder encoder;

    @Autowired
    private JwtUtils jwtUtils;

    @Autowired
    private RefreshTokenService refreshTokenService;

    @Autowired
    private CommonService commonService;

    @Autowired
    private DeviceRepository deviceRepository;

    @PostMapping("/signup-nms")
    public ResponseEntity<?> registerNMSUser(@RequestBody SignupRequest signUpRequest) {
        if (userRepository.existsByUsername(signUpRequest.getUsername())) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: Username is already taken!"));
        }

        if (userRepository.existsByEmail(signUpRequest.getEmail())) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: Email is already in use!"));
        }

        // Create new user's account
        UsersEntity user = new UsersEntity(signUpRequest, encoder.encode(signUpRequest.getPassword()));

        Set<String> strRoles = signUpRequest.getRole();
        List<RoleEnum> roles = new ArrayList<>();

        if (strRoles == null) {
            RoleEnum userRole = RoleEnum.ROLE_USER;
            roles.add(userRole);
        } else {
            strRoles.forEach(role -> {
                switch (role) {
                    case "admin":
                        RoleEnum adminRole = RoleEnum.ROLE_ADMIN;
                        roles.add(adminRole);
                        break;
                    default:
                        RoleEnum userRole = RoleEnum.ROLE_USER;
                        roles.add(userRole);
                }
            });
        }

        user.setRoles(roles);
        userRepository.save(user);

        // Capturing alarms
        commonService.captureAlarm(signUpRequest.getUsername(), AppUtils.SIGNUP_ALARM_DESC, AppUtils.REGISTER_ALARM_TYPE, null, null, "200");

        return ResponseEntity.ok(new MessageResponse("User registered successfully!"));
    }

    @PostMapping("/signup")
    public ResponseEntity<?> registerUser(@RequestBody SignupRequest signUpRequest) {
        if (userRepository.existsByUsername(signUpRequest.getUsername())) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: Username is already taken!"));
        }

        if (userRepository.existsByEmail(signUpRequest.getEmail())) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: Email is already in use!"));
        }

        // Create new user's account
        UsersEntity user = new UsersEntity(signUpRequest.getUsername(), signUpRequest.getEmail(), signUpRequest.getPhoneNumber());

        Set<String> strRoles = signUpRequest.getRole();
        List<RoleEnum> roles = new ArrayList<>();

        if (strRoles == null) {
            RoleEnum userRole = RoleEnum.ROLE_USER;
            roles.add(userRole);
        } else {
            strRoles.forEach(role -> {
                switch (role) {
                    case "admin":
                        RoleEnum adminRole = RoleEnum.ROLE_ADMIN;
                        roles.add(adminRole);
                        break;
                    default:
                        RoleEnum userRole = RoleEnum.ROLE_USER;
                        roles.add(userRole);
                }
            });
        }

        user.setRoles(roles);
        userRepository.save(user);

        // Capturing alarms
        commonService.captureAlarm(signUpRequest.getUsername(), AppUtils.SIGNUP_ALARM_DESC, AppUtils.REGISTER_ALARM_TYPE, null, null, "200");

        return ResponseEntity.ok(new MessageResponse("User registered successfully!"));
    }

    @PostMapping("/refreshtoken")
    public ResponseEntity<?> refreshtoken(@RequestBody TokenRefreshRequest request) {
        String requestRefreshToken = request.getRefreshToken();

        return refreshTokenService.findByToken(requestRefreshToken)
                .map(refreshTokenService::verifyExpiration)
                .map(RefreshTokenEntity::getUser)
                .map(user -> {
                    String token = jwtUtils.generateTokenFromUsername(user.getUsername());
                    return ResponseEntity.ok(new TokenRefreshResponse(token, requestRefreshToken));
                })
                .orElseThrow(() -> new TokenRefreshException(requestRefreshToken,
                        "Refresh token is not in database!"));
    }

    @PostMapping("/signout")
    public ResponseEntity<?> logoutUser() {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        String userId = userDetails.getId();
        refreshTokenService.deleteByUserId(userId);
        return ResponseEntity.ok(new MessageResponse("Log out successful!"));
    }

    @PostMapping("/signin")
    public ResponseEntity<?> signin(@RequestBody CreateUserRequestDTO requestDTO) {

        try {
            List<DevicesEntity> devicesEntityList = (List<DevicesEntity>) deviceRepository.findAll();
            if (!devicesEntityList.isEmpty()) {
                Session session = null;

                String deviceId = devicesEntityList.get(0).getDeviceId();
                session = new JSch().getSession(requestDTO.getUsername(), deviceId, 22);
                session.setPassword(requestDTO.getPassword());
                session.setConfig("StrictHostKeyChecking", "no");
                session.connect();
                if (session != null) {
                    session.disconnect();
                }

                // Capturing alarms
                commonService.captureAlarm(requestDTO.getUsername(), AppUtils.LOGIN_ALARM_DESC, AppUtils.LOGIN_ALARM_TYPE, null, null, "200");

                Optional<UsersEntity> usersEntity = userRepository.findByUsername(requestDTO.getUsername());
                if (usersEntity.isPresent()) {
                    return ResponseEntity.ok(new JwtResponse(jwtUtils.generateTokenFromUsername(requestDTO.getUsername()), usersEntity.get()));
                } else
                    return ResponseEntity.badRequest().body(new BaseResponseDTO("User not found", 400));
            } else
                return ResponseEntity.badRequest().body(new BaseResponseDTO("Device not found", 400));
        } catch (Exception e) {
            // throw new RuntimeException(e);
            return ResponseEntity.badRequest().body(new BaseResponseDTO("Invalid username and password, SSH connection failed!", 400));
        }
    }

    @PostMapping("/signin-nms")
    public ResponseEntity<Object> authenticateNMSUser(@RequestBody LoginRequest loginRequest) {

        Boolean isValidUser = userRepository.existsByEmail(loginRequest.getUsername());

        if (!isValidUser) {
            // Capturing alarms
            return ResponseEntity.badRequest().body(new MessageResponse("Error: Invalid username or password!"));
        }

        UsersEntity user = userRepository.findByEmail(loginRequest.getUsername());

        String username = user.getUsername();

        Authentication authentication = authenticationManager
                .authenticate(new UsernamePasswordAuthenticationToken(username, loginRequest.getPassword()));

        SecurityContextHolder.getContext().setAuthentication(authentication);

        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();

        String jwt = jwtUtils.generateJwtToken(userDetails);

        List<String> roles = userDetails.getAuthorities().stream().map(item -> item.getAuthority())
                .collect(Collectors.toList());

        RefreshTokenEntity refreshToken = refreshTokenService.createRefreshToken(userDetails.getId());

        // Capturing alarms
        commonService.captureAlarm(username, AppUtils.LOGIN_ALARM_DESC, AppUtils.LOGIN_ALARM_TYPE, null, null, "200");

        return ResponseEntity.ok(new JwtResponse(jwt, refreshToken.getToken(), userDetails.getId(),
                userDetails.getUsername(), userDetails.getEmail(), roles));
    }

}
