package com.gsnms.scheduler.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.advancePacketBroker.AdvancePBDeviceEntity;

import java.util.Optional;

public interface AdvancePBDeviceRepository extends ArangoRepository<AdvancePBDeviceEntity, String> {
    Optional<AdvancePBDeviceEntity> findByDeviceId(String device);
}
