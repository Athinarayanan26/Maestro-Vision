package com.gsnms.scheduler.repository.advancePacketBroker;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.advancePacketBroker.Rule2actionEntity;

import java.util.Optional;

public interface Rule2actionRepository extends ArangoRepository<Rule2actionEntity,String> {
    Optional<Rule2actionEntity> findByDeviceId(String deviceId);
}
