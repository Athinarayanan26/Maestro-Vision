package com.gsnms.server.repository;

import com.arangodb.springframework.annotation.Query;
import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.InterfaceStatisticsEntity;
import org.springframework.data.repository.query.Param;

import java.time.Instant;
import java.util.List;


public interface InterfaceStatisticsRepository extends ArangoRepository<InterfaceStatisticsEntity, String> {

    List<InterfaceStatisticsEntity> findByDeviceId(String deviceId);

    @Query("FOR c IN interface_stat FILTER c.deviceId == @deviceId AND c.timestamp <= @instant AND  c.timestamp >= @instantBefore RETURN c")
    Iterable<InterfaceStatisticsEntity> findByDeviceIdAndTimestampBetween(@Param("deviceId") String deviceId, @Param("instant") Instant instant, @Param("instantBefore") Instant instantBefore);

    List<InterfaceStatisticsEntity> findByDeviceIdIn(List<String> deviceId);

    // Delete by deviceId directly
    void deleteByDeviceId(String deviceId);
}
