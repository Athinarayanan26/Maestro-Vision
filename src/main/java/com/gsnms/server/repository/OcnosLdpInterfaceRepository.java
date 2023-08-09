package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.OcnosLdpInterfaceEntity;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface OcnosLdpInterfaceRepository extends ArangoRepository<OcnosLdpInterfaceEntity, String> {

    List<OcnosLdpInterfaceEntity> findByDeviceId(String deviceId);

    Optional<OcnosLdpInterfaceEntity> findByDeviceIdAndName(String deviceId, String name);
}
