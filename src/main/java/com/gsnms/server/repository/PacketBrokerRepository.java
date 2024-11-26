package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.PacketBrokerCoordinatesEntity;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PacketBrokerRepository extends ArangoRepository<PacketBrokerCoordinatesEntity, String> {

    Optional<PacketBrokerCoordinatesEntity> findByDeviceId(String deviceId);

    List<PacketBrokerCoordinatesEntity> findByDeviceIdIn(List<String> deviceId);

    // Delete by deviceId directly
    void deleteByDeviceId(String deviceId);
}
