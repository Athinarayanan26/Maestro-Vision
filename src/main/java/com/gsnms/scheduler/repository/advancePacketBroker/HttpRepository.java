package com.gsnms.scheduler.repository.advancePacketBroker;


import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.advancePacketBroker.HttpEntity;

import java.util.Optional;

public interface HttpRepository extends ArangoRepository<HttpEntity,String> {
    Optional<HttpEntity> findByDeviceId(String deviceId);
}
