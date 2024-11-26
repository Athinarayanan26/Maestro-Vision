package com.gsnms.server.repository.advance;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.advance.AdvanceHttpEntity;

import java.util.Optional;

public interface HttpRepository extends ArangoRepository<AdvanceHttpEntity,String> {
    Optional<AdvanceHttpEntity> findByDeviceId(String deviceId);

    // Delete by deviceId directly
    void deleteByDeviceId(String deviceId);
}
