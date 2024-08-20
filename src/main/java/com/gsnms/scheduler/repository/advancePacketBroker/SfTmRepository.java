package com.gsnms.scheduler.repository.advancePacketBroker;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.advancePacketBroker.SfTmEntity;

import java.util.Optional;

public interface SfTmRepository extends ArangoRepository<SfTmEntity,String> {
    Optional<SfTmEntity> findByDeviceId(String deviceId);
}
