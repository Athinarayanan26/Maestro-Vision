package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.OcnosLdpInterfaceEntity;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface OcnosLdpInterfaceRepository extends ArangoRepository<OcnosLdpInterfaceEntity, String> {

    Optional<OcnosLdpInterfaceEntity> findByDeviceId(String deviceId);
}
