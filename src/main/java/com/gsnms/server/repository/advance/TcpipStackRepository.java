package com.gsnms.server.repository.advance;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.advance.TcpipStackEntity;

import java.util.Optional;

public interface TcpipStackRepository extends ArangoRepository<TcpipStackEntity,String> {
    Optional<TcpipStackEntity> findByDeviceId(String deviceId);

    // Delete by deviceId directly
    void deleteByDeviceId(String deviceId);
}
