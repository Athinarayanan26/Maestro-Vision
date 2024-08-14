package com.gsnms.scheduler.repository.advancePacketBroker;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.advancePacketBroker.SysDebugEntity;

import java.util.Optional;

public interface SysDebugRepository extends ArangoRepository<SysDebugEntity,String> {
    Optional<SysDebugEntity> findByDeviceId(String deviceId);
}