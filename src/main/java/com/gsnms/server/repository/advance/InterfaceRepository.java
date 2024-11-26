package com.gsnms.server.repository.advance;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.advance.InterfaceEntity;

import java.util.concurrent.Future;
import java.util.Optional;

public interface InterfaceRepository extends ArangoRepository<InterfaceEntity, String> {
    Optional<InterfaceEntity> findByDeviceId(String deviceId);

    // Delete by deviceId directly
    void deleteByDeviceId(String deviceId);
}
