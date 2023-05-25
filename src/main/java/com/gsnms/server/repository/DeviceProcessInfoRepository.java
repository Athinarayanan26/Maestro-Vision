package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.DeviceProcessEntity;
import org.springframework.stereotype.Repository;

@Repository
public interface DeviceProcessInfoRepository extends ArangoRepository<DeviceProcessEntity, String> {

    Iterable<DeviceProcessEntity> findByDeviceId(String deviceId);
}
