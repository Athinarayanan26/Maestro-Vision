package com.gsnms.server.controller;

import com.gsnms.server.dto.*;
import com.gsnms.server.entity.RefreshTokenEntity;
import com.gsnms.server.entity.RoleEnum;
import com.gsnms.server.entity.UsersEntity;
import com.gsnms.server.exception.TokenRefreshException;
import com.gsnms.server.repository.RoleRepository;
import com.gsnms.server.repository.UsersRepository;
import com.gsnms.server.security.jwt.JwtUtils;
import com.gsnms.server.security.services.RefreshTokenService;
import com.gsnms.server.security.services.UserDetailsImpl;
import com.gsnms.server.service.common.CommonService;
import com.gsnms.server.utils.AppUtils;
import org.apache.catalina.User;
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

    @PostMapping("/signin")
    public ResponseEntity<?> authenticateUser(@RequestBody LoginRequest loginRequest) {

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

    @PostMapping("/signup")
    public ResponseEntity<?> registerUser(@RequestBody SignupRequest signUpRequest) {
        if (userRepository.existsByUsername(signUpRequest.getUsername())) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: Username is already taken!"));
        }

        if (userRepository.existsByEmail(signUpRequest.getEmail())) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: Email is already in use!"));
        }

        // Create new user's account
        UsersEntity user = new UsersEntity(signUpRequest.getUsername(), signUpRequest.getEmail(),
                encoder.encode(signUpRequest.getPassword()), signUpRequest.getPhoneNumber());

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

}
