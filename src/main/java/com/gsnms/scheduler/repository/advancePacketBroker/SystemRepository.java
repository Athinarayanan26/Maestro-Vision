package com.gsnms.scheduler.repository.advancePacketBroker;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.advancePacketBroker.SystemEntity;

import java.util.Optional;

public interface SystemRepository extends ArangoRepository<SystemEntity,String> {
    Optional<SystemEntity> findByDeviceId(String deviceId);
}