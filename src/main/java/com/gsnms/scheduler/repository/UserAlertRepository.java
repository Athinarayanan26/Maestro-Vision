package com.gsnms.scheduler.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.UserAlertEntity;
import org.snmp4j.User;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserAlertRepository extends ArangoRepository<UserAlertEntity, String> {

    Optional<UserAlertEntity> findByDeviceIdAndType(String deviceId, String type);

    List<UserAlertEntity> findByDeviceIdAndTypeIn(String deviceId, List<String> mediaList);
}
