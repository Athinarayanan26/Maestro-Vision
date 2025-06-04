package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.RoleEnum;
import com.gsnms.server.entity.UsersEntity;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@Repository
public interface UsersRepository extends ArangoRepository<UsersEntity, String> {

    Optional<UsersEntity> findByUsername(String username);

    Optional<UsersEntity> findByEmail(String email);

    //UsersEntity findByUsername(String username);

    Boolean existsByUsername(String username);

    Boolean existsByEmail(String email);

    List<UsersEntity> findByRoles(List<RoleEnum> roles);

    //UsersEntity findByEmail(String username);

    List<UsersEntity> findByDeviceId(String deviceId);

    List<UsersEntity> findAByIsCli(Boolean isCli);

    // New method to delete users by deviceId
    void deleteByDeviceId(String deviceId);
}
