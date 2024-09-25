package com.gsnms.scheduler.repository.advancePacketBroker;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.advancePacketBroker.LogEntity;

import java.util.Optional;

public interface LogRepository extends ArangoRepository<LogEntity,String> {
    Optional<LogEntity> findByDeviceId(String deviceId);
}
