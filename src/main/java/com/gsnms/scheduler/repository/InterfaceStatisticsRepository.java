package com.gsnms.scheduler.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.InterfaceStatisticsEntity;
import org.springframework.stereotype.Repository;

import java.time.Instant;
//import java.util.Optional;

@Repository
public interface InterfaceStatisticsRepository extends ArangoRepository<InterfaceStatisticsEntity, String> {

    //Optional<InterfaceStatisticsEntity> findByDeviceId(String deviceId);

    void deleteByTimestampBefore(Instant minus);

}
