package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.OcnosISISInstanceEntity;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface OcnosISISInstanceRepository extends ArangoRepository<OcnosISISInstanceEntity, String> {

    Optional<OcnosISISInstanceEntity> findByDeviceIdAndInstance(String deviceId, String instance);

    List<OcnosISISInstanceEntity> findByDeviceId(String deviceId);
}
