package com.gsnms.scheduler.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.RouteEntity;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RouteRepository extends ArangoRepository<RouteEntity, String> {

    List<RouteEntity> findByDeviceId(String deviceId);
}