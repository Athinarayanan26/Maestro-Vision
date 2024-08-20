package com.gsnms.scheduler.repository.advancePacketBroker;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.advancePacketBroker.FlowEntity;

import java.util.Optional;

public interface FlowRepository extends ArangoRepository<FlowEntity,String> {
    Optional<FlowEntity> findByDeviceId(String deviceId);
}
