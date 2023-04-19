package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.DevicesEntity;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DeviceRepository extends ArangoRepository<DevicesEntity, String> {

    List<DevicesEntity> findByDeviceIdIn(List<String> deviceIps);

}