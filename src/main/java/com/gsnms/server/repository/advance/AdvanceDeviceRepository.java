package com.gsnms.server.repository.advance;

import com.arangodb.springframework.annotation.Query;
import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.advance.AdvanceDeviceEntity;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.repository.query.Param;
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

    // Delete by deviceId directly
    void deleteByDeviceId(String deviceId);

    @Query("FOR d IN apbdevices RETURN d.deviceId")
    List<String> findAllDeviceIds();

    @Query("RETURN LENGTH(FOR d IN apbdevices FILTER d.deviceId == @deviceId RETURN d) > 0")
    boolean existsById(@Param("deviceId") String deviceId);
}

