package com.gsnms.server.repository.advance;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.advance.SftmEntity;

import java.util.Optional;

//@Repository
public interface SftmRepository extends ArangoRepository<SftmEntity,String> {
    Optional<SftmEntity> findByDeviceId(String deviceId);

    // Delete by deviceId directly
    void deleteByDeviceId(String deviceId);
}

