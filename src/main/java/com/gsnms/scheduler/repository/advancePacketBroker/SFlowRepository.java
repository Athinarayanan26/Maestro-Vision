package com.gsnms.scheduler.repository.advancePacketBroker;


import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.advancePacketBroker.SflowEntity;

import java.util.Optional;

public interface SFlowRepository extends ArangoRepository<SflowEntity,String> {
    Optional<SflowEntity> findByDeviceId(String deviceId);
}
