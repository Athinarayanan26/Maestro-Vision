package com.gsnms.scheduler.repository;

import com.arangodb.springframework.annotation.Query;
import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.advancePacketBroker.AdvancePBDeviceEntity;
import org.springframework.data.repository.query.Param;

import java.util.Optional;

public interface AdvancePBDeviceRepository extends ArangoRepository<AdvancePBDeviceEntity, String> {
    Optional<AdvancePBDeviceEntity> findByDeviceId(String device);

    @Query("RETURN LENGTH(FOR d IN apbdevices FILTER d.deviceId == @deviceId RETURN d) > 0")
    boolean existsById(@Param("deviceId") String deviceId);
}
