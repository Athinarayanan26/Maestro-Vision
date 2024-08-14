package com.gsnms.scheduler.repository.advancePacketBroker;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.advancePacketBroker.LicenseEntity;

import java.util.Optional;

public interface LicenseRepository extends ArangoRepository<LicenseEntity,String> {
    Optional<LicenseEntity> findByDeviceId(String deviceId);
}
