package com.gsnms.scheduler.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.InterfaceEdgeEntity;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface InterfaceEdgeRepository extends ArangoRepository<InterfaceEdgeEntity, String> {

    Optional<InterfaceEdgeEntity> findByFromAndTo(String interfaceFrom, String interfaceEntity);

    List<InterfaceEdgeEntity> findByFrom(String deviceId);
}
