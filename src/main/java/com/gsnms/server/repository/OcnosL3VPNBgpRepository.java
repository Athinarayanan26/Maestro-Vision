package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.OcnosL3VPNBgpEntity;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface OcnosL3VPNBgpRepository extends ArangoRepository<OcnosL3VPNBgpEntity, String> {

    Optional<OcnosL3VPNBgpEntity> findByDeviceIdAndBgpAs(String deviceId, String bgpAs);
}
