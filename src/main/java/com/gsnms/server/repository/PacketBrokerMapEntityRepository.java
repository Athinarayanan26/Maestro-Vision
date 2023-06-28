package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.PacketBrokerMapEntity;
import org.springframework.stereotype.Repository;

@Repository
public interface PacketBrokerMapEntityRepository extends ArangoRepository<PacketBrokerMapEntity, String> {

    PacketBrokerMapEntity findByDeviceIdAndMapId(String deviceId, String mapId);
}
