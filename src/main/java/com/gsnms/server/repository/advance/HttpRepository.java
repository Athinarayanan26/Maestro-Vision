package com.gsnms.server.repository.advance;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.advance.HttpEntity;

import java.util.Optional;

public interface HttpRepository extends ArangoRepository<HttpEntity,String> {
    Optional<HttpEntity> findByDeviceId(String deviceId);
}
