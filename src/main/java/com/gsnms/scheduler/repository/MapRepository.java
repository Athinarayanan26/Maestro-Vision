package com.gsnms.scheduler.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.MapEntity;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MapRepository extends ArangoRepository<MapEntity, String> {

    List<MapEntity> findByDeviceId(String deviceId);

    boolean existsByMapId(String mapId);
}
