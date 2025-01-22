package com.gsnms.scheduler.repository.advancePacketBroker;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.advancePacketBroker.AclConfigEntity;

import java.util.Optional;

public interface AclConfigRepository extends ArangoRepository<AclConfigEntity,String> {
    Optional<AclConfigEntity> findByDeviceId(String deviceId);
}
