package com.gsnms.scheduler.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.PollingIntervalEntity;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface PollingIntervalRepository extends ArangoRepository<PollingIntervalEntity, String> {

    Optional<PollingIntervalEntity> findByDeviceIdAndMgmtIpAddress(String deviceId, String mgmtIpAddress);

    Optional<PollingIntervalEntity> findByDeviceId(String deviceId);

    // Delete by deviceId directly
    void deleteByDeviceId(String deviceId);
}