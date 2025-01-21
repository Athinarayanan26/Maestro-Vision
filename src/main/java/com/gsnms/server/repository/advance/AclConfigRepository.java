package com.gsnms.server.repository.advance;
import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.advance.AclConfigEntity;

import java.util.Optional;

public interface AclConfigRepository extends ArangoRepository<AclConfigEntity,String> {
    Optional<AclConfigEntity> findByDeviceId(String deviceId);

    // Delete by deviceId directly
    void deleteByDeviceId(String deviceId);

}
