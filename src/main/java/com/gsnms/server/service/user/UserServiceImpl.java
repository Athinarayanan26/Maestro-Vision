package com.gsnms.server.service.user;

import com.gsnms.server.dto.BaseResponseDTO;
import com.gsnms.server.dto.UserErrorResponseDTO;
import com.gsnms.server.dto.UserRequestDTO;
import com.gsnms.server.dto.UserResponseDTO;
import com.gsnms.server.entity.RoleEnum;
import com.gsnms.server.entity.UsersEntity;
import com.gsnms.server.exception.BadRequestException;
import com.gsnms.server.repository.RoleRepository;
import com.gsnms.server.repository.UsersRepository;
import com.gsnms.server.service.common.CommonService;
import com.gsnms.server.utils.AppUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.concurrent.atomic.AtomicInteger;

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

    private static final Logger LOGGER = LoggerFactory.getLogger(UserServiceImpl.class);

    @Override
    public ResponseEntity<List<UserResponseDTO>> getUsers() {
        List<UserResponseDTO> userResponseDTOList = new ArrayList<>();
        Iterable<UsersEntity> userEntityIterable = userRepository.findAll();

        if (((Collection<?>) userEntityIterable).size() > 0) {
            userEntityIterable.forEach(userEntity -> {
                userResponseDTOList.add(new UserResponseDTO(userEntity));
            });
        }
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
            }
        }
        if (userRequestDTO.getNewPassword() != null) {
//            if (!bCryptPasswordEncoder.matches(userRequestDTO.getCurrentPassword(), userEntity.getPassword())) {
//                return ResponseEntity.ok(new BaseResponseDTO("Given old password is incorrect", 400));
//            } else if (bCryptPasswordEncoder.matches(userRequestDTO.getNewPassword(), userEntity.getPassword())) {
//                return ResponseEntity.ok(new BaseResponseDTO("Given new and current passwords are same", 400));
//            } else if (bCryptPasswordEncoder.matches(userRequestDTO.getCurrentPassword(), userEntity.getPassword())) {
            userEntity.setPassword(bCryptPasswordEncoder.encode(userRequestDTO.getNewPassword()));
            //  }
        }
        if (userRequestDTO.getPhoneNumber() != null) {
            userEntity.setPhoneNumber(userRequestDTO.getPhoneNumber());
        }
        if (userRequestDTO.getRole() != null && !userRequestDTO.getRole().isBlank()) {
            if (userEntity.getRoles().get(0).equals(RoleEnum.ROLE_ADMIN)) {
                List<UsersEntity> usersEntityList = userRepository.findByRoles(userEntity.getRoles());
                if (usersEntityList.size() == 1) {
                    return ResponseEntity.ok(new BaseResponseDTO("Cannot be updated", 200));
                }
            }
            userEntity.setRoles(Arrays.asList(userRequestDTO.getRole().equalsIgnoreCase("admin") ? RoleEnum.ROLE_ADMIN : RoleEnum.ROLE_USER));
        }
        userRepository.save(userEntity);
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

            // capture Alarm

            commonService.captureAlarm(SecurityContextHolder.getContext().getAuthentication().getName(), AppUtils.USER_DELETED_ALARM_DESC, AppUtils.DELETED_ALARM_TYPE, null, null, "200");
        } else {
            return ResponseEntity.ok(new BaseResponseDTO("User not found", 400));
        }
        return ResponseEntity.ok(new BaseResponseDTO("Given user is deleted", 200));
    }

    public Optional<UsersEntity> findUserById(String userId) {
        return userRepository.findById(userId);
    }

}
