package com.gsnms.scheduler.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.AdvancePBDeviceEntity;
import com.gsnms.scheduler.entity.DevicesEntity;

public interface AdvancePBDeviceRepository extends ArangoRepository<AdvancePBDeviceEntity, String> {
}
