package com.gsnms.scheduler.repository.advancePacketBroker;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.advancePacketBroker.ActionsEntity;

import java.util.Optional;

public interface ActionsRepository extends ArangoRepository<ActionsEntity,String> {
    Optional<ActionsEntity> findByDeviceId(String deviceId);
}