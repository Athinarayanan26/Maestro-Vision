package com.gsnms.scheduler.repository.advancePacketBroker;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.advancePacketBroker.InterfaceStatisticsEntity;

import java.time.Instant;
//import java.util.Optional;

public interface InterfaceStatsRepository extends ArangoRepository<InterfaceStatisticsEntity, String> {

    //Optional<InterfaceStatisticsEntity> findByDeviceId(String deviceId);

    void deleteByTimestampBefore(Instant minus);

}
