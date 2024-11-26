package com.gsnms.server.repository.advance;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.advance.IngressEntity;

import java.util.Optional;

public interface IngressRepository extends ArangoRepository<IngressEntity,String> {
    Optional<IngressEntity> findByDeviceId(String deviceId);

    // Delete by deviceId directly
    void deleteByDeviceId(String deviceId);
}
