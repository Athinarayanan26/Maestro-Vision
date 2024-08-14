package com.gsnms.scheduler.repository.advancePacketBroker;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.advancePacketBroker.GreEntity;

import java.util.Optional;

public interface GreRepository extends ArangoRepository<GreEntity,String> {
    Optional<GreEntity> findByDeviceId(String deviceId);
}
