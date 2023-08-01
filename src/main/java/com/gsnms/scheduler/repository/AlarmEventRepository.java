package com.gsnms.scheduler.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.AlarmEventEntity;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface AlarmEventRepository extends ArangoRepository<AlarmEventEntity, String> {

    Optional<AlarmEventEntity> findByDeviceIdAndName(String deviceId, String name);

    Optional<AlarmEventEntity> findByDeviceIdAndNameAndCurrentStatus(String deviceId, String name, String currentStatus);
}
