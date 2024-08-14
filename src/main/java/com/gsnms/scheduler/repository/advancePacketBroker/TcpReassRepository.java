package com.gsnms.scheduler.repository.advancePacketBroker;


import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.advancePacketBroker.TcpReassEntity;

import java.util.Optional;

public interface TcpReassRepository extends ArangoRepository<TcpReassEntity,String> {
    Optional<TcpReassEntity> findByDeviceId(String deviceId);
}