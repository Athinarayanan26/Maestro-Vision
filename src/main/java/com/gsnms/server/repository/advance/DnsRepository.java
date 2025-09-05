package com.gsnms.server.repository.advance;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.advance.DnsEntity;

import java.util.Optional;

public interface DnsRepository extends ArangoRepository<DnsEntity,String> {
    Optional<DnsEntity> findByDeviceId(String deviceId);

    // Delete by deviceId directly
    void deleteByDeviceId(String deviceId);
}
