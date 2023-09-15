package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.DevicesEntity;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DeviceRepository extends ArangoRepository<DevicesEntity, String> {

    List<DevicesEntity> findByDeviceIdIn(List<String> deviceIps);

    Optional<DevicesEntity> findByDeviceId(String deviceId);

    Page<DevicesEntity> findByOsVersionIn(List<String> validOsVerionList, Pageable paging);

    Page<DevicesEntity> findByOsVersionNotIn(List<String> validOsVerionList, Pageable paging);

    Page<DevicesEntity> findByDeviceIdContaining(String deviceId, Pageable paging);

    long countByOsVersionInAndStatus(List<String> validOsVerionList, String reachable);

    long countByOsVersionNotInAndStatus(List<String> validOsVerionList, String reachable);
}