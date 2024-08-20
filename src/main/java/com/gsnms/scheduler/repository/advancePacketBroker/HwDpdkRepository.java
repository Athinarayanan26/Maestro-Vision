package com.gsnms.scheduler.repository.advancePacketBroker;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.advancePacketBroker.HwDpdkEntity;

import java.util.Optional;

public interface HwDpdkRepository extends ArangoRepository<HwDpdkEntity,String> {
    Optional<HwDpdkEntity> findByDeviceId(String deviceId);
}
