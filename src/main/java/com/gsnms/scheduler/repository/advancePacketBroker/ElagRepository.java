package com.gsnms.scheduler.repository.advancePacketBroker;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.advancePacketBroker.ElagEntity;

import java.util.Optional;

public interface ElagRepository extends ArangoRepository<ElagEntity,String> {
    Optional<ElagEntity> findByDeviceId(String deviceId);
}
