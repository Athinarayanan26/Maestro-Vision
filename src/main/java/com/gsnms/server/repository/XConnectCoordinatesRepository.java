package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.XConnectCoordinatesEntity;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface XConnectCoordinatesRepository extends ArangoRepository<XConnectCoordinatesEntity, String> {

    Optional<XConnectCoordinatesEntity> findByDeviceId(String deviceId);

    List<XConnectCoordinatesEntity> findByDeviceIdIn(List<String> deviceId);
}
