package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.OcnosLdpInstanceEntity;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface OcnosLdpInstanceRepository extends ArangoRepository<OcnosLdpInstanceEntity, String> {

    Optional<OcnosLdpInstanceEntity> findByDeviceId(String deviceId);

    Optional<OcnosLdpInstanceEntity> findByDeviceIdAndLdpInstance(String deviceId, String ldpInstance);
}
