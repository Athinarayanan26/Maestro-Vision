package com.gsnms.server.repository.advance;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.advance.SipEntity;

import java.util.Optional;

public interface SipRepository extends ArangoRepository<SipEntity,String> {
    Optional<SipEntity> findByDeviceId(String deviceId);

    // Delete by deviceId directly
    void deleteByDeviceId(String deviceId);
}
