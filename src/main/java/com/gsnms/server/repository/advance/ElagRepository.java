package com.gsnms.server.repository.advance;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.advance.ElagEntity;

import java.util.Optional;

public interface ElagRepository extends ArangoRepository<ElagEntity,String> {
    Optional<ElagEntity> findByDeviceId(String deviceId);

    // Delete by deviceId directly
    void deleteByDeviceId(String deviceId);
}
