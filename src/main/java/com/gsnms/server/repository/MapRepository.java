package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.MapEntity;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface MapRepository extends ArangoRepository<MapEntity, String> {

    List<MapEntity> findByDeviceId(String deviceId);

    Page<MapEntity> findByDeviceId(String deviceId, Pageable pageable);

    Optional<MapEntity> findByDeviceIdAndMapId(String deviceId, String mapId);

    List<MapEntity> findByDeviceIdIn(List<String> deviceId);

    void deleteByDeviceId(String existingDeviceId);

    Page<MapEntity> findByDeviceIdContaining(String deviceId, Pageable paging);

    Page<MapEntity> findByDeviceIdAndMapId(String deviceId, String mapId, Pageable paging);
}
