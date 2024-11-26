package com.gsnms.server.repository.advance;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.advance.SnmpEntity;

import java.util.Optional;

public interface SnmpRepository extends ArangoRepository<SnmpEntity,String> {
    Optional<SnmpEntity> findByDeviceId(String deviceId);

    // Delete by deviceId directly
    void deleteByDeviceId(String deviceId);
}
