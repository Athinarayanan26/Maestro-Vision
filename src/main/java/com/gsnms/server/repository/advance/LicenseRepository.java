package com.gsnms.server.repository.advance;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.advance.LicenseEntity;

import java.util.Optional;

public interface LicenseRepository extends ArangoRepository<LicenseEntity,String> {

    Optional<LicenseEntity> findByDeviceId(String deviceId);

    // Delete by deviceId directly
    void deleteByDeviceId(String deviceId);
}
