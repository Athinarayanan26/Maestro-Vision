package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.OcnosISISInterfaceEntity;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface OcnosISISInterfaceRepository extends ArangoRepository<OcnosISISInterfaceEntity, String> {

    Optional<OcnosISISInterfaceEntity> findByDeviceIdAndInterfaceName(String deviceId, String interfaceName);

    List<OcnosISISInterfaceEntity> findByDeviceId(String deviceId);
}
