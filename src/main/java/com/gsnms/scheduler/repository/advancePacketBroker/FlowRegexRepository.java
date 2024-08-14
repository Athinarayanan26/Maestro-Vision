package com.gsnms.scheduler.repository.advancePacketBroker;


import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.advancePacketBroker.FlowRegexEntity;

import java.util.Optional;

public interface FlowRegexRepository extends ArangoRepository<FlowRegexEntity,String> {
    Optional<FlowRegexEntity> findByDeviceId(String deviceId);
}
