package com.gsnms.server.repository.advance;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.advance.FlowRegexEntity;

import java.util.Optional;

public interface FlowRegexRepository extends ArangoRepository<FlowRegexEntity,String> {
    Optional<FlowRegexEntity> findByDeviceId(String deviceId);

    // Delete by deviceId directly
    void deleteByDeviceId(String deviceId);
}
