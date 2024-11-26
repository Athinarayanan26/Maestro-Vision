package com.gsnms.server.repository.advance;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.advance.GreEntity;

import java.util.Optional;

public interface GreRepository extends ArangoRepository<GreEntity,String> {
    Optional<GreEntity> findByDeviceId(String deviceId);

    // Delete by deviceId directly
    void deleteByDeviceId(String deviceId);
}
