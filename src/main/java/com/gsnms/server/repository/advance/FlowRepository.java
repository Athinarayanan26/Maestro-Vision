package com.gsnms.server.repository.advance;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.advance.FlowEntity;
import com.gsnms.server.entity.advance.FlowRegexEntity;
import com.gsnms.server.entity.advance.SystemEntity;

import java.util.concurrent.Future;
import java.util.Optional;

public interface FlowRepository extends ArangoRepository<FlowEntity, String> {
    Optional<FlowEntity> findByDeviceId(String deviceId);

    // Delete by deviceId directly
    void deleteByDeviceId(String deviceId);
}
