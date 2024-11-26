package com.gsnms.server.repository.advance;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.advance.SnmpEntity;
import com.gsnms.server.entity.advance.TcpEncapEntity;

import java.util.Optional;

public interface TcpEncapRepository extends ArangoRepository<TcpEncapEntity,String> {
    Optional<TcpEncapEntity> findByDeviceId(String deviceId);

    // Delete by deviceId directly
    void deleteByDeviceId(String deviceId);
}
