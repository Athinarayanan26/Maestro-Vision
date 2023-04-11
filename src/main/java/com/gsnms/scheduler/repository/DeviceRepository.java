package com.gsnms.scheduler.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.model.Device;
import org.springframework.stereotype.Repository;

@Repository
public interface DeviceRepository extends ArangoRepository<Device, String> {
}
