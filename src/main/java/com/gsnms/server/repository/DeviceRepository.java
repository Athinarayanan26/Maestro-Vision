package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.DeviceEntity;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DeviceRepository extends ArangoRepository<DeviceEntity, String> {

    List<DeviceEntity> findByDeviceIdIn(List<String> deviceIps);

}