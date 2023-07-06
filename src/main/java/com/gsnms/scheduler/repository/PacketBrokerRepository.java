package com.gsnms.scheduler.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.PacketBrokerCoordinatesEntity;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface PacketBrokerRepository extends ArangoRepository<PacketBrokerCoordinatesEntity, String> {

    Optional<PacketBrokerCoordinatesEntity> findByDeviceId(String deviceId);
}
