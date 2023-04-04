package com.restconf.scheduler.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.restconf.scheduler.model.InterfaceEdge;
import org.springframework.stereotype.Repository;

@Repository
public interface InterfaceEdgeRepository extends ArangoRepository<InterfaceEdge, String> {
}
