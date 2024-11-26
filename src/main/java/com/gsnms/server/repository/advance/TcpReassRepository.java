package com.gsnms.server.repository.advance;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.advance.SystemEntity;
import java.util.Optional;
import com.gsnms.server.entity.advance.TcpReassEntity;
import org.springframework.stereotype.Repository;

import java.util.concurrent.Future;

@Repository
public interface TcpReassRepository extends ArangoRepository<TcpReassEntity, String> {
    Optional<TcpReassEntity> findByDeviceId(String deviceId);

    // Delete by deviceId directly
    void deleteByDeviceId(String deviceId);
}
