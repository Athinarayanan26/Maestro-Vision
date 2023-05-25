package com.gsnms.scheduler.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.DeviceProcessEntity;
import org.springframework.stereotype.Repository;

import java.time.Instant;

@Repository
public interface DeviceProcessInfoRepository extends ArangoRepository<DeviceProcessEntity, String> {

    void deleteByTimestampBefore(Instant minus);
}
