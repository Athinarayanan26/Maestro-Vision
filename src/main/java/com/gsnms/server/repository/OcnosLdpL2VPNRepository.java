package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.OcnosLdpL2VPNEntity;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface OcnosLdpL2VPNRepository extends ArangoRepository<OcnosLdpL2VPNEntity, String> {

    Optional<OcnosLdpL2VPNEntity> findByDeviceIdAndVpnId(String deviceId, String vplsIdentifier);

    List<OcnosLdpL2VPNEntity> findByDeviceId(String deviceId);
}
