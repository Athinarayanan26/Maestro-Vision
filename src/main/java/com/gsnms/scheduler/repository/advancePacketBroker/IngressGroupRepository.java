package com.gsnms.scheduler.repository.advancePacketBroker;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.advancePacketBroker.IngressGroupEntity;

import java.util.Optional;

public interface IngressGroupRepository extends ArangoRepository<IngressGroupEntity,String> {
    Optional<IngressGroupEntity> findByDeviceId(String deviceId);
}
