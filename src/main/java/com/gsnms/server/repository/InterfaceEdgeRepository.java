package com.gsnms.server.repository;


import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.InterfaceEdgeEntity;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface InterfaceEdgeRepository extends ArangoRepository<InterfaceEdgeEntity, String> {

    Optional<InterfaceEdgeEntity> findByFromAndTo(String interfaceFrom, String interfaceEntity);

    List<InterfaceEdgeEntity> findByFrom(String deviceId);

    Iterable<InterfaceEdgeEntity> findByStatus(String active);
}
