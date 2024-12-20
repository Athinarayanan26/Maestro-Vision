package com.gsnms.scheduler.repository.advancePacketBroker;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.advancePacketBroker.LldpEntity;

import java.util.Optional;

public interface LldpRepository extends ArangoRepository<LldpEntity,String> {
    Optional<LldpEntity> findByDeviceId(String deviceId);
}