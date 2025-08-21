package com.gsnms.server.service.user;

import com.gsnms.server.dto.*;
import com.gsnms.server.entity.RoleEnum;
import com.gsnms.server.entity.UsersEntity;
import com.gsnms.server.enums.EventDescriptionType;
import com.gsnms.server.enums.EventType;
import com.gsnms.server.repository.RoleRepository;
import com.gsnms.server.repository.UsersRepository;
import com.gsnms.server.security.AuthUtil;
import com.gsnms.server.service.common.CommonService;
import com.gsnms.server.utils.AppUtils;
import com.gsnms.server.utils.CommonUtils;
import com.gsnms.server.utils.EventLogger;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.*;

import static com.gsnms.server.service.advancePacketBroker.AdvancePackerBrokerServiceImpl.toJsonString;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UsersRepository userRepository;

    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    private BCryptPasswordEncoder bCryptPasswordEncoder;

    @Autowired
    private CommonService commonService;

    @Autowired
    private PasswordEncoder encoder;

    @Autowired
    private RestTemplate restTemplate;

    @Autowired
    private EventLogger eventLogger;

    private static final Logger LOGGER = LoggerFactory.getLogger(UserServiceImpl.class);

    @Override
    public ResponseEntity<List<UserResponseDTO>> getUsers() {
        List<UserResponseDTO> userResponseDTOList = new ArrayList<>();
        List<UsersEntity> userEntityIterable = userRepository.findAByIsCli(true);
        userEntityIterable.forEach(userEntity -> userResponseDTOList.add(new UserResponseDTO(userEntity)));
        return ResponseEntity.ok(userResponseDTOList);
    }

    @Override
    public ResponseEntity<Object> getUserById(String userId) {
        Optional<UsersEntity> userEntityOptional = findUserById(userId);
        if (userEntityOptional.isPresent()) {
            return ResponseEntity.ok(new UserResponseDTO(userEntityOptional.get()));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Given user record is not found", 400));
    }

    @Override
    public ResponseEntity<Object> updateUser(UserRequestDTO userRequestDTO) {
        UsersEntity userEntity;
        Map<String, Object> modifiedFields = new HashMap<>();

        Optional<UsersEntity> userEntityOptional = findUserById(userRequestDTO.getUserId());

        if (userEntityOptional.isEmpty()) {
            return ResponseEntity.ok(new BaseResponseDTO("Given user is not found", 400));
        }
        userEntity = userEntityOptional.get();
        if (userRequestDTO.getEmail() != null) {
            if (userRepository.existsByEmail(userRequestDTO.getEmail())) {
                return ResponseEntity.ok(new BaseResponseDTO("Given mail id already registered", 400));
            } else {
                userEntity.setEmail(userRequestDTO.getEmail());
                modifiedFields.put("email", userRequestDTO.getEmail());
            }
        }
        if (userRequestDTO.getPhoneNumber() != null) {
            userEntity.setPhoneNumber(userRequestDTO.getPhoneNumber());
            modifiedFields.put("phoneNumber", userRequestDTO.getPhoneNumber());
        }
        if (userRequestDTO.getNewPassword() != null) {
            userEntity.setPassword(encoder.encode(userRequestDTO.getNewPassword()));
            modifiedFields.put("password", "********");
        }
        if (userRequestDTO.getRole() != null && !userRequestDTO.getRole().isBlank()) {
            if (userEntity.getRoles().get(0).equals(RoleEnum.ROLE_ADMIN)) {
                List<UsersEntity> usersEntityList = userRepository.findByRoles(userEntity.getRoles());
                if (usersEntityList.size() == 1) {
                    return ResponseEntity.ok(new BaseResponseDTO("Cannot be updated", 200));
                }
            }
            userEntity.setRoles(Arrays.asList(userRequestDTO.getRole().equalsIgnoreCase("admin") ? RoleEnum.ROLE_ADMIN : RoleEnum.ROLE_USER));
            modifiedFields.put("role", userRequestDTO.getRole());
        }
        userRepository.save(userEntity);
        eventLogger.logEvent(null, EventType.USER_MANAGEMENT, toJsonString(modifiedFields), null, 200, AuthUtil.getCurrentUsername(),
                EventDescriptionType.USER_UPDATED.format(userEntity.getUsername()));

        return ResponseEntity.ok(new BaseResponseDTO("Given user details updated successfully", 200));
    }

    @Override
    public ResponseEntity<Object> deleteUserById(String userId) {
        Optional<UsersEntity> usersEntities = findUserById(userId);
        if (usersEntities.isPresent()) {
            UsersEntity user = usersEntities.get();
            if (user.getRoles().get(0).equals(RoleEnum.ROLE_ADMIN)) {
                List<UsersEntity> usersEntityList = userRepository.findByRoles(user.getRoles());
                if (usersEntityList.size() == 1) {
                    return ResponseEntity.ok(new UserErrorResponseDTO("Cannot be Deleted", 200, "yes"));
                    //  throw new BadRequestException("User cannot be deleted. Admin count: 1");
                }
            }
            userRepository.deleteById(userId);
            // Capture events
            eventLogger.logEvent(null, EventType.USER_MANAGEMENT, null, null, 200, AuthUtil.getCurrentUsername(),
                    EventDescriptionType.USER_DELETED.format(user.getUsername()));

            // capture Alarm

            //commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.USER_DELETED_ALARM_DESC, AppUtils.DELETED_ALARM_TYPE, null, null, "200", String.valueOf(usersEntities));
        } else {
            return ResponseEntity.ok(new BaseResponseDTO("User not found", 400));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Given user is deleted", 200));
    }

    public Optional<UsersEntity> findUserById(String userId) {
        return userRepository.findById(userId);
    }


    @Override
    public ResponseEntity<Object> createUser(CreateUserRequestDTO createUserRequestDTO) {
        try {
            if (createUserRequestDTO.getIsUpdate() != null && !createUserRequestDTO.getIsUpdate() && userRepository.existsByUsername(createUserRequestDTO.getUsername())) {
                return ResponseEntity.badRequest().body(new MessageResponse("Error: Username is already taken!"));
            }

            String url = "https://" + createUserRequestDTO.getDeviceId() + ":9898/user";

            Map<String, String> map = new HashMap<>();

            if (createUserRequestDTO.getUsername() != null)
                map.put("username", createUserRequestDTO.getUsername());
            if (createUserRequestDTO.getIsUpdate() != null && createUserRequestDTO.getIsUpdate() && createUserRequestDTO.getNewPassword() != null)
                map.put("newpassword", createUserRequestDTO.getNewPassword());
            else
                map.put("password", createUserRequestDTO.getPassword());
            if (createUserRequestDTO.getRole() != null)
                map.put("role", createUserRequestDTO.getRole().equalsIgnoreCase("ROLE_ADMIN") ? "read-write" : "read-only");

            ResponseEntity<String> response;
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            HttpEntity<String> entity = new HttpEntity<>(CommonUtils.toJsonString(map), headers);
            if (createUserRequestDTO.getIsUpdate() != null && createUserRequestDTO.getIsUpdate()) {
                response = restTemplate.exchange(url, HttpMethod.PUT, entity, String.class);
            } else {
                response = restTemplate.exchange(url, HttpMethod.POST, entity, String.class);
            }

            String status = response.getBody();
            if (status != null && status.contains("errval")) {
                return ResponseEntity.ok(new BaseResponseDTO(status, 400));
            }

            UsersEntity usersEntity;
            if (createUserRequestDTO.getIsUpdate() != null && createUserRequestDTO.getIsUpdate()) {
                usersEntity = UsersEntity.getUpdatedObject(userRepository.findByUsername(createUserRequestDTO.getUsername()).get(), createUserRequestDTO);
            } else
                usersEntity = new UsersEntity(createUserRequestDTO.getUsername(), createUserRequestDTO.getEmail(), createUserRequestDTO.getPhoneNumber(), createUserRequestDTO.getRole(), createUserRequestDTO.getDeviceId());
            userRepository.save(usersEntity);

            // Capturing alarms
            commonService.captureAlarm(createUserRequestDTO.getUsername(), AppUtils.SIGNUP_ALARM_DESC, AppUtils.REGISTER_ALARM_TYPE, null, null, "200", " ");

            return ResponseEntity.ok(new MessageResponse("User registered successfully!"));
        } catch (Exception e) {
            LOGGER.error("Error occurred:", e.getMessage());
            return ResponseEntity.ok(new BaseResponseDTO("Error occurred while creating the user", 400));
        }
    }

    @Override
    public ResponseEntity<Object> deleteUser(CreateUserRequestDTO createUserRequestDTO) {
        try {
            if (!userRepository.existsByUsername(createUserRequestDTO.getUsername())) {
                return ResponseEntity.badRequest().body(new MessageResponse("Error: Username not exists!"));
            }

            String url = "https://" + createUserRequestDTO.getDeviceId() + ":9898/user/" + createUserRequestDTO.getUsername();

            ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.DELETE, null, String.class);
            String status = response.getBody();

            if (status != null && status.contains("errval")) {
                return ResponseEntity.ok(new BaseResponseDTO(status, 400));
            }

            Optional<UsersEntity> usersEntityOptional = userRepository.findByUsername(createUserRequestDTO.getUsername());
            userRepository.delete(usersEntityOptional.get());

            // Capturing alarms
            commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.USER_DELETED_ALARM_DESC, AppUtils.DELETED_ALARM_TYPE, null, null, "200", " ");

            return ResponseEntity.ok(new MessageResponse("User Deleted successfully!"));
        } catch (Exception e) {
            LOGGER.error("Error occurred:", e.getMessage());
            return ResponseEntity.ok(new BaseResponseDTO("Error occurred while deleting the user", 400));
        }
    }

    @Override
    public ResponseEntity<Object> getUsersByDeviceId(String deviceId) {
        List<UserResponseDTO> userResponseDTOList = new ArrayList<>();
        List<UsersEntity> userEntityIterable = userRepository.findByDeviceId(deviceId);

        userEntityIterable.forEach(userEntity -> {
            userResponseDTOList.add(new UserResponseDTO(userEntity));
        });
        return ResponseEntity.ok(userResponseDTOList);
    }
}