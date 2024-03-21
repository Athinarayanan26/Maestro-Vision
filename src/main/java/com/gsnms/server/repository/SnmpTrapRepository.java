package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.SnmpTrapEntity;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SnmpTrapRepository extends ArangoRepository<SnmpTrapEntity, String> {

    Optional<SnmpTrapEntity> findByDeviceIdAndVersion(String deviceId, String version);

    List<SnmpTrapEntity> findByDeviceId(String deviceId);

    void deleteByDeviceId(String existingDeviceId);
}
