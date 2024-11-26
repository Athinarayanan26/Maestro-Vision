package com.gsnms.server.repository.advance;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.advance.MemCheckEntity;

import java.util.Optional;

public interface MemCheckRepository extends ArangoRepository<MemCheckEntity,String> {
    Optional<MemCheckEntity>findByDeviceId(String deviceId);

    // Delete by deviceId directly
    void deleteByDeviceId(String deviceId);
}