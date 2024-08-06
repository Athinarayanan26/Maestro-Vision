package com.gsnms.scheduler.repository;


import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.advancePacketBroker.ElagEntity;
import com.gsnms.scheduler.entity.advancePacketBroker.SflowEntity;

import java.util.Optional;

public interface ElagRepository extends ArangoRepository<ElagEntity,String> {
    Optional<ElagEntity> findByDeviceId(String deviceId);
}
