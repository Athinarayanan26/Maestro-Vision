package com.gsnms.server.repository.advance;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.advance.AclEntity;

import java.util.Optional;

public interface AclRepository extends ArangoRepository<AclEntity,String> {
    Optional<AclEntity> findByDeviceId(String deviceId);

    // Delete by deviceId directly
    void deleteByDeviceId(String deviceId);

}
