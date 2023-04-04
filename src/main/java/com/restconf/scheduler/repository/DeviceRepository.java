package com.restconf.scheduler.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.restconf.scheduler.model.Device;
import org.springframework.stereotype.Repository;

@Repository
public interface DeviceRepository extends ArangoRepository<Device, String> {
}
