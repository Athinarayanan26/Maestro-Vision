package com.gsnms.scheduler.repository.advancePacketBroker;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.advancePacketBroker.AclEntity;

import java.util.Optional;

public interface AclRepository extends ArangoRepository<AclEntity,String> {
    Optional<AclEntity> findByDeviceId(String deviceId);
}
