package com.gsnms.scheduler.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.AlaramEventEntity;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface AlaramEventRepository extends ArangoRepository<AlaramEventEntity, String> {

    Optional<AlaramEventEntity> findByDeviceId(String deviceId);
}
