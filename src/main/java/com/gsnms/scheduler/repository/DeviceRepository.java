package com.gsnms.scheduler.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.DevicesEntity;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface DeviceRepository extends ArangoRepository<DevicesEntity, String> {

    Optional<DevicesEntity> findByDeviceId(String deviceId);

}
