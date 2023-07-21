package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.OcnosOspfInterfaceEntity;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface OcnosInterfaceRepository extends ArangoRepository<OcnosOspfInterfaceEntity, String> {

    Optional<OcnosOspfInterfaceEntity> findByDeviceIdAndName(String deviceId, String name);

    List<OcnosOspfInterfaceEntity> findByDeviceId(String deviceId);
}
