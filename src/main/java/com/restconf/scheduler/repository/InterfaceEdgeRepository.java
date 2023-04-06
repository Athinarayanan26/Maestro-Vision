package com.restconf.scheduler.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.restconf.scheduler.model.InterfaceEdge;
import com.restconf.scheduler.model.Interfaces;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface InterfaceEdgeRepository extends ArangoRepository<InterfaceEdge, String> {

    Optional<InterfaceEdge> findByFromAndTo(String interfaceFrom, String interfaceEntity);

    List<InterfaceEdge> findByFrom(String deviceId);
}
