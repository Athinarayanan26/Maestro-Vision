package com.gsnms.scheduler.repository.advancePacketBroker;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.advancePacketBroker.NetflowEntity;

import java.util.Optional;

public interface NetFlowRepository extends ArangoRepository<NetflowEntity,String> {
    Optional<NetflowEntity> findByDeviceId(String deviceId);
}
