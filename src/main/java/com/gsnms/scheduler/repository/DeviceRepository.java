package com.gsnms.scheduler.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.DevicesEntity;
import org.springframework.stereotype.Repository;

@Repository
public interface DeviceRepository extends ArangoRepository<DevicesEntity, String> {
}
