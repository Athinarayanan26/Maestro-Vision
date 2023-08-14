package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.UserAlertEntity;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserAlertRepository extends ArangoRepository<UserAlertEntity, String> {

    List<UserAlertEntity> findByDeviceId(String deviceId);

    Optional<UserAlertEntity> findByDeviceIdAndSeverity(String deviceId, String severity);
}
