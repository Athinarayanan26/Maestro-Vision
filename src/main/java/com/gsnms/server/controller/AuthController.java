package com.gsnms.server.controller;

import com.gsnms.server.dto.*;
import com.gsnms.server.entity.DevicesEntity;
import com.gsnms.server.entity.RefreshTokenEntity;
import com.gsnms.server.entity.RoleEnum;
import com.gsnms.server.entity.UsersEntity;
import com.gsnms.server.enums.EventDescriptionType;
import com.gsnms.server.enums.EventType;
import com.gsnms.server.exception.TokenRefreshException;
import com.gsnms.server.repository.DeviceRepository;
import com.gsnms.server.repository.RoleRepository;
import com.gsnms.server.repository.UsersRepository;
import com.gsnms.server.security.AuthUtil;
import com.gsnms.server.security.jwt.JwtUtils;
import com.gsnms.server.security.services.RefreshTokenService;
import com.gsnms.server.security.services.UserDetailsImpl;
import com.gsnms.server.service.common.CommonService;
import com.gsnms.server.utils.AppUtils;
import com.gsnms.server.utils.EventLogger;
import com.jcraft.jsch.JSch;
import com.jcraft.jsch.Session;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.*;
import java.util.concurrent.CompletableFuture;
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

    @Autowired
    private EventLogger eventLogger;

    @PostMapping("/signup-nms")
    @Transactional
    public ResponseEntity<?> registerUser(@RequestBody SignupRequest signUpRequest) {
        // Validate user doesn't already exist
        ResponseEntity<?> validationError = validateUserDoesNotExist(signUpRequest.getUsername(), signUpRequest.getEmail());
        if (validationError != null) {
            return validationError;
        }

        // Create and save user
        UsersEntity user = createUser(signUpRequest);
        UsersEntity savedUser = userRepository.save(user);

        // Capture events
        eventLogger.logEvent(null, EventType.USER_MANAGEMENT, null, null, 200, AuthUtil.getCurrentUsername(),
                EventDescriptionType.USER_ADDED.format(user.getUsername()));

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new MessageResponse("User registered successfully!"));
    }

    @PostMapping("/refreshtoken")
    public ResponseEntity<?> refreshToken(@RequestBody TokenRefreshRequest request) {
        try {
            RefreshTokenEntity refreshToken = refreshTokenService
                    .findByToken(request.getRefreshToken())
                    .orElseThrow(() -> new TokenRefreshException(
                            request.getRefreshToken(),
                            "Refresh token not found"
                    ));

            // Verify expiration
            refreshTokenService.verifyExpiration(refreshToken);

            // Generate new access token
            String newAccessToken = jwtUtils.generateTokenFromUsername(
                    refreshToken.getUser().getUsername()
            );

            return ResponseEntity.ok(new TokenRefreshResponse(
                    newAccessToken,
                    request.getRefreshToken()
            ));

        } catch (TokenRefreshException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(new MessageResponse(e.getMessage()));
        }
    }

    // Helper methods
    private ResponseEntity<?> validateUserDoesNotExist(String username, String email) {
        if (userRepository.existsByUsername(username)) {
            return ResponseEntity.badRequest()
                    .body(new MessageResponse("Error: Username is already taken!"));
        }

        if (userRepository.existsByEmail(email)) {
            return ResponseEntity.badRequest()
                    .body(new MessageResponse("Error: Email is already in use!"));
        }

        return null; // No validation errors
    }

    private UsersEntity createUser(SignupRequest signUpRequest) {
        UsersEntity user = new UsersEntity(signUpRequest, encoder.encode(signUpRequest.getPassword()));

        List<RoleEnum> roles = determineUserRoles(signUpRequest.getRole());
        user.setRoles(roles);

        return user;
    }

    private List<RoleEnum> determineUserRoles(Set<String> strRoles) {
        if (strRoles == null || strRoles.isEmpty()) {
            return Arrays.asList(RoleEnum.ROLE_USER);
        }

        return strRoles.stream()
                .map(this::mapStringToRole)
                .collect(Collectors.toList());
    }

    private RoleEnum mapStringToRole(String role) {
        switch (role.toLowerCase()) {
            case "admin":
                return RoleEnum.ROLE_ADMIN;
            default:
                return RoleEnum.ROLE_USER;
        }
    }

    // Method support both username AND email login
    @PostMapping("/signin-nms")
    public ResponseEntity<Object> authenticateFlexibleUser(@RequestBody LoginRequest loginRequest) {
        try {
            // Check if input is email or username
            UsersEntity user = findUserByUsernameOrEmail(loginRequest.getUsername());
            if (user == null) {
                return ResponseEntity.badRequest()
                        .body(new MessageResponse("Error: Invalid credentials!"));
            }

            // Authenticate using the actual username
            Authentication authentication = authenticateUser(user.getUsername(), loginRequest.getPassword());
            if (authentication == null) {
                return ResponseEntity.badRequest()
                        .body(new MessageResponse("Error: Invalid credentials!"));
            }

            return generateSuccessResponse(authentication, user.getUsername());

        } catch (Exception e) {
            //logger.error("Authentication failed for user: {}", loginRequest.getUsername(), e);
            return ResponseEntity.badRequest()
                    .body(new MessageResponse("Error: Invalid credentials!"));
        }
    }

    // Helper methods

    private UsersEntity findUserByUsernameOrEmail(String usernameOrEmail) {
        // Try to find by username first
        Optional<UsersEntity> userOpt = userRepository.findByUsername(usernameOrEmail);
        if (userOpt.isPresent()) {
            return userOpt.get();
        }

        // If not found, try to find by email
        if (isValidEmail(usernameOrEmail)) {
            return userRepository.findByEmail(usernameOrEmail).orElse(null);
        }

        return null;
    }

    private boolean isValidEmail(String input) {
        // Simple email validation
        return input != null && input.contains("@") && input.contains(".");
    }

    private Authentication authenticateUser(String username, String password) {
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(username, password)
            );
            SecurityContextHolder.getContext().setAuthentication(authentication);
            return authentication;
        } catch (AuthenticationException e) {
            // Authentication failed
            return null;
        }
    }

    private ResponseEntity<Object> generateSuccessResponse(Authentication authentication, String username) {
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();

        // Generate JWT token
        String jwt = jwtUtils.generateJwtToken(userDetails);

        // Extract roles
        List<String> roles = userDetails.getAuthorities().stream()
                .map(GrantedAuthority::getAuthority)
                .collect(Collectors.toList());

        // Create refresh token
        RefreshTokenEntity refreshToken = refreshTokenService.createRefreshToken(userDetails.getId());

        // Capture events
        eventLogger.logEvent(null, EventType.AUTHENTICATION, null, null, 200, AuthUtil.getCurrentUsername(),
                EventDescriptionType.USER_LOGGED_IN.format(userDetails.getUsername()));

        return ResponseEntity.ok(new JwtResponse(
                jwt,
                refreshToken.getToken(),
                userDetails.getId(),
                userDetails.getUsername(),
                userDetails.getEmail(),
                roles
        ));
    }

    @PostMapping("/signout-nms")
    public ResponseEntity<?> logoutUser(@RequestBody TokenRefreshRequest logoutRequest) {
        try {
            // Validate request
            ResponseEntity<?> validationError = validateLogoutRequest(logoutRequest);
            if (validationError != null) {
                return validationError;
            }

            String refreshToken = logoutRequest.getRefreshToken();
            String username= AuthUtil.getCurrentUsername();

            // Delete refresh token
            refreshTokenService.deleteByToken(refreshToken);

            // Clear security context
            SecurityContextHolder.clearContext();

            // Capture events
            eventLogger.logEvent(null, EventType.AUTHENTICATION, null, null, 200, username,
                    EventDescriptionType.USER_LOGGED_OUT.format(username));
            return ResponseEntity.ok(new MessageResponse("User signed out successfully!"));

        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new MessageResponse("Error: Logout failed. Please try again."));
        }
    }

    // Helper methods
    private ResponseEntity<?> validateLogoutRequest(TokenRefreshRequest logoutRequest) {
        if (logoutRequest == null) {
            return ResponseEntity.badRequest()
                    .body(new MessageResponse("Error: Logout request cannot be empty!"));
        }

        if (logoutRequest.getRefreshToken() == null || logoutRequest.getRefreshToken().trim().isEmpty()) {
            return ResponseEntity.badRequest()
                    .body(new MessageResponse("Error: Refresh token is required for logout!"));
        }

        return null; // No validation errors
    }
      /*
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
        //commonService.captureAlarm(signUpRequest.getUsername(), AppUtils.SIGNUP_ALARM_DESC, AppUtils.REGISTER_ALARM_TYPE, null, null, "200", " ");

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
        commonService.captureAlarm(signUpRequest.getUsername(), AppUtils.SIGNUP_ALARM_DESC, AppUtils.REGISTER_ALARM_TYPE, null, null, "200", " ");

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
                commonService.captureAlarm(requestDTO.getUsername(), AppUtils.LOGIN_ALARM_DESC, AppUtils.LOGIN_ALARM_TYPE, null, null, "200", " ");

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
    public ResponseEntity<Object> authenticateNMSUser(@RequestBody LoginRequests loginRequest) {

        Boolean isValidUser = userRepository.existsByEmail(loginRequest.getUsername());

        if (!isValidUser) {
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
        commonService.captureAlarm(username, AppUtils.LOGIN_ALARM_DESC, AppUtils.LOGIN_ALARM_TYPE, null, null, "200", " ");

        return ResponseEntity.ok(new JwtResponse(jwt, refreshToken.getToken(), userDetails.getId(),
                userDetails.getUsername(), userDetails.getEmail(), roles));
    }

 */
}
