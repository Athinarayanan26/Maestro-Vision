package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.AlarmEventEntity;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface AlarmEventRepository extends ArangoRepository<AlarmEventEntity, String> {

    Optional<AlarmEventEntity> findByDeviceIdAndName(String deviceId, String name);

    List<AlarmEventEntity> findByDeviceId(String deviceId);

    List<AlarmEventEntity> findByName(String name);
}
