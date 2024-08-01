package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.AdvanceDeviceEntity;
import com.gsnms.server.entity.DevicesEntity;
import org.json.JSONArray;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface AdvanceDeviceRepository extends ArangoRepository<AdvanceDeviceEntity, String> {
    List<AdvanceDeviceEntity> findByDeviceIdIn(List<String> deviceIps);

    Optional<AdvanceDeviceEntity> findByDeviceId(String deviceId);

    Page<AdvanceDeviceEntity> findByDeviceIdContaining(String deviceId, Pageable paging);

    Page<AdvanceDeviceEntity> findByOsVersionIn(List<String> validOsVerionList, Pageable paging);

    Long countByOsVersionInAndStatus(List<String> validOsVerionList, String reachable);

    Page<AdvanceDeviceEntity> findByOsVersionNotIn(List<String> validOsVerionList, Pageable paging);

    Long countByOsVersionNotInAndStatus(List<String> validOsVerionList, String reachable);
}

