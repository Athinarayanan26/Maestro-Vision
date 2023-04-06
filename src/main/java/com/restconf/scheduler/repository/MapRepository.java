package com.restconf.scheduler.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.restconf.scheduler.model.MapEntity;
import org.springframework.stereotype.Repository;

@Repository
public interface MapRepository extends ArangoRepository<MapEntity, String> {
}
