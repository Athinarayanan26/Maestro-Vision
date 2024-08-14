package com.gsnms.scheduler.repository.advancePacketBroker;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.advancePacketBroker.SnmpEntity;

import java.util.Optional;

public interface SnmpRepository extends ArangoRepository<SnmpEntity,String> {
    Optional<SnmpEntity> findByDeviceId(String deviceId);
}