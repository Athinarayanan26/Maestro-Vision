package com.gsnms.scheduler.repository.advancePacketBroker;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.advancePacketBroker.InterfaceStatisticsEntity;
import com.gsnms.scheduler.entity.advancePacketBroker.SystemStatisticsEntity;

import java.time.Instant;

public interface SystemStatisticsRepository extends ArangoRepository<SystemStatisticsEntity, String>{
    void deleteByTimestampBefore(Instant minus);
}


