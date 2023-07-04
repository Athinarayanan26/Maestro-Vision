package com.gsnms.scheduler.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.MapEntity;
import org.springframework.stereotype.Repository;

@Repository
public interface MapRepository extends ArangoRepository<MapEntity, String> {
}
