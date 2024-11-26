package com.gsnms.server.repository.advance;

import com.arangodb.springframework.annotation.Query;
import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.advance.SystemStatEntity;
import org.springframework.data.repository.query.Param;

import java.time.Instant;
import java.util.List;

public interface SystemStatsRepository extends ArangoRepository<com.gsnms.server.entity.advance.SystemStatEntity, String> {
    List<SystemStatEntity> findByDeviceId(String deviceId);

    @Query("FOR c IN system_advance_stat FILTER c.deviceId == @deviceId AND c.timestamp <= @instant AND  c.timestamp >= @instantBefore RETURN c")
    Iterable<com.gsnms.server.entity.advance.SystemStatEntity> findByDeviceIdAndTimestampBetween(@Param("deviceId") String deviceId, @Param("instant") Instant instant, @Param("instantBefore") Instant instantBefore);

    // Delete by deviceId directly
    void deleteByDeviceId(String deviceId);

  //  List<com.gsnms.server.entity.advance.SystemStatEntity> findByDeviceIdIn(List<String> deviceId);
}
