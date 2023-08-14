package com.gsnms.scheduler.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.UserAlertEntity;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserAlertRepository extends ArangoRepository<UserAlertEntity, String> {

    Optional<UserAlertEntity> findByDeviceIdAndSeverity(String deviceId, String severity);
}
