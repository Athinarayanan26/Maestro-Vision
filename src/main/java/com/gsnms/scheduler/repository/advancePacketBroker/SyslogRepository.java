package com.gsnms.scheduler.repository.advancePacketBroker;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.advancePacketBroker.SyslogEntity;

import java.util.Optional;

public interface SyslogRepository extends ArangoRepository<SyslogEntity,String> {
    Optional<SyslogEntity> findByDeviceId(String deviceId);
}
