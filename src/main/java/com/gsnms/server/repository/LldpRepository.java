package com.gsnms.server.repository;

import com.gsnms.server.entity.DevicesEntity;
import com.arangodb.springframework.repository.ArangoRepository;

public interface LldpRepository extends ArangoRepository<DevicesEntity, String> {
    Iterable<DevicesEntity> findByDeviceId(String deviceId);
}




