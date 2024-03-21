package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.ImageEntity;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ImageRepository extends ArangoRepository<ImageEntity, String> {

    Optional<ImageEntity> findByDeviceId(String deviceId);

    void deleteByDeviceId(String existingDeviceId);
}
