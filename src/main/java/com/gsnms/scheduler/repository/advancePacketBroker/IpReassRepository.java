package com.gsnms.scheduler.repository.advancePacketBroker;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.advancePacketBroker.IpReassEntity;

import java.util.Optional;

public interface IpReassRepository extends ArangoRepository<IpReassEntity,String> {
    Optional<IpReassEntity> findByDeviceId(String deviceId);
}
