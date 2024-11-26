package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.DeviceLicenseEntity;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DeviceLicenseRepository extends ArangoRepository<DeviceLicenseEntity, String> {

    Optional<DeviceLicenseEntity> findByDeviceId(String deviceId);

    List<DeviceLicenseEntity> findByDeviceIdIn(List<String> deviceId);

    // Delete by deviceId directly
    void deleteByDeviceId(String deviceId);
}
