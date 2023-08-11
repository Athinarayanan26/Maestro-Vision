package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.OcnosLdpTargetedPeerEntity;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface OcnosLdpTargetedPeerRepository extends ArangoRepository<OcnosLdpTargetedPeerEntity, String> {

    Optional<OcnosLdpTargetedPeerEntity> findByDeviceIdAndTargetAddress(String deviceId, String targetAddress);

    List<OcnosLdpTargetedPeerEntity> findByDeviceId(String deviceId);
}
