package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.MapEntity;
import org.springframework.stereotype.Repository;

@Repository
public interface MapRepository extends ArangoRepository<MapEntity, String> {
}
