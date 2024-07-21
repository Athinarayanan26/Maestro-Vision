package com.gsnms.scheduler.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.advancePacketBroker.AdvancePBDeviceEntity;

public interface AdvancePBDeviceRepository extends ArangoRepository<AdvancePBDeviceEntity, String> {
}
