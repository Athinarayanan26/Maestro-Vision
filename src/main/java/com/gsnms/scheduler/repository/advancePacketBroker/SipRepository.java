package com.gsnms.scheduler.repository.advancePacketBroker;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.advancePacketBroker.SipEntity;

import java.util.Optional;

public interface SipRepository extends ArangoRepository<SipEntity,String> {
    Optional<SipEntity> findByDeviceId(String deviceId);
}
