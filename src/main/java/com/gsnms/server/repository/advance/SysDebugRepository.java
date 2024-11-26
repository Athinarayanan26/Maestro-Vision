package com.gsnms.server.repository.advance;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.advance.SysDebugEntity;

import java.util.Optional;

public interface SysDebugRepository extends ArangoRepository<SysDebugEntity,String> {
    Optional<SysDebugEntity> findByDeviceId(String deviceId);

    // Delete by deviceId directly
    void deleteByDeviceId(String deviceId);
}
