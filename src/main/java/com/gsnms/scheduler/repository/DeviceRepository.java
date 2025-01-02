package com.gsnms.scheduler.repository;

import com.arangodb.springframework.annotation.Query;
import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.DevicesEntity;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface DeviceRepository extends ArangoRepository<DevicesEntity, String> {

    Optional<DevicesEntity> findByDeviceId(String deviceId);

    @Query("RETURN LENGTH(FOR d IN devices FILTER d.deviceId == @deviceId RETURN d) > 0")
    boolean existsById(@Param("deviceId") String deviceId);
}
