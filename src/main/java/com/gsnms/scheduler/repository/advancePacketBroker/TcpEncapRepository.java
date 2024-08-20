package com.gsnms.scheduler.repository.advancePacketBroker;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.advancePacketBroker.TcpEncapEntity;

import java.util.Optional;

public interface TcpEncapRepository extends ArangoRepository<TcpEncapEntity,String> {
    Optional<TcpEncapEntity> findByDeviceId(String deviceId);
}