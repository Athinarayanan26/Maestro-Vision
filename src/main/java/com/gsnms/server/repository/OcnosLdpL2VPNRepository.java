package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.OcnosL2VPNEntity;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface OcnosLdpL2VPNRepository extends ArangoRepository<OcnosL2VPNEntity, String> {

    Optional<OcnosL2VPNEntity> findByDeviceIdAndVpnId(String deviceId, String vplsIdentifier);

    List<OcnosL2VPNEntity> findByDeviceId(String deviceId);
}
