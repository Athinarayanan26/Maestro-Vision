package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.OcnosInterfaceEntity;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface OcnosInterfaceRepository extends ArangoRepository<OcnosInterfaceEntity, String> {

    Optional<OcnosInterfaceEntity> findByDeviceIdAndName(String deviceId, String name);

    List<OcnosInterfaceEntity> findByDeviceId(String deviceId);
}
