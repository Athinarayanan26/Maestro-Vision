package com.gsnms.scheduler.repository.advancePacketBroker;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.advancePacketBroker.InterfacesEntity;

import java.util.Optional;

public interface InterfaceRepository extends ArangoRepository<InterfacesEntity,String> {
    Optional<InterfacesEntity> findByDeviceId(String deviceId);
}
