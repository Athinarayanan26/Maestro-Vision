package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.RouteEntity;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface RouteRepository extends ArangoRepository<RouteEntity, String> {

    Optional<RouteEntity> findByDeviceIdAndRouteIpAddress(String deviceId, String routeIpAddress);

    List<RouteEntity> findByDeviceId(String deviceId);

    void deleteByDeviceId(String existingDeviceId);
}