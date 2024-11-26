package com.gsnms.server.repository;

import com.arangodb.springframework.annotation.Query;
import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.DeviceProcessEntity;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.Instant;
import java.util.List;

@Repository
public interface DeviceProcessInfoRepository extends ArangoRepository<DeviceProcessEntity, String> {

    List<DeviceProcessEntity> findByDeviceId(String deviceId);

    @Query("FOR c IN device_process_info FILTER c.deviceId == @deviceId AND c.timestamp <= @instant AND  c.timestamp >= @instantBefore RETURN c")
    Iterable<DeviceProcessEntity> findByDeviceIdAndTimestampBetween(@Param("deviceId") String deviceId, @Param("instant") Instant instant, @Param("instantBefore") Instant instantBefore);

    List<DeviceProcessEntity> findByDeviceIdIn(List<String> deviceId);

      // Delete by deviceId directly
    void deleteByDeviceId(String deviceId);
}
