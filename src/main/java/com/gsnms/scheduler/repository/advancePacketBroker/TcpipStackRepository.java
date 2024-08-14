package com.gsnms.scheduler.repository.advancePacketBroker;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.advancePacketBroker.TcpipStackEntity;

import java.util.Optional;

public interface TcpipStackRepository extends ArangoRepository<TcpipStackEntity,String> {
    Optional<TcpipStackEntity> findByDeviceId(String deviceId);
}
