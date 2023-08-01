package com.gsnms.scheduler.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.AlarmEventEntity;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface AlarmEventRepository extends ArangoRepository<AlarmEventEntity, String> {

    Optional<AlarmEventEntity> findByDeviceId(String deviceId);

    Optional<AlarmEventEntity> findByDeviceIdAndName(String deviceId, String name);
}
