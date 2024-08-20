package com.gsnms.scheduler.repository.advancePacketBroker;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.advancePacketBroker.DnsEntity;

import java.util.Optional;

public interface DnsRepository extends ArangoRepository<DnsEntity,String> {
    Optional<DnsEntity> findByDeviceId(String deviceId);
}
