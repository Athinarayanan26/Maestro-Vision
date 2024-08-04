package com.gsnms.scheduler.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.advancePacketBroker.SflowEntity;

import java.util.Optional;

public interface SFlowRepository extends ArangoRepository<SflowEntity,Long> {
    Optional<SflowEntity> findByDeviceId(String deviceId);
}
