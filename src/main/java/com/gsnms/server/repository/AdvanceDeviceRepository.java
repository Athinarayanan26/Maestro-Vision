package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.AdvanceDeviceEntity;
import com.gsnms.server.entity.DevicesEntity;
import org.json.JSONArray;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface AdvanceDeviceRepository extends ArangoRepository<AdvanceDeviceEntity, String> {
    List<AdvanceDeviceEntity> findByDeviceIdIn(List<String> deviceIps);

    Optional<AdvanceDeviceEntity> findByDeviceId(String deviceId);
}

