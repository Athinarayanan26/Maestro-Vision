package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.OcnosInstanceEntity;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface OcnosInstanceRepository extends ArangoRepository<OcnosInstanceEntity, String> {

    Optional<OcnosInstanceEntity> findByDeviceIdAndOspfId(String deviceId, String ospfId);

    List<OcnosInstanceEntity> findByDeviceId(String deviceId);
}
