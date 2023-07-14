package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.OcnosLdpPeersEntity;
import com.gsnms.server.entity.OcnosLdpTransportAddressEntity;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface OcnosLdpPeersRepository extends ArangoRepository<OcnosLdpPeersEntity, String> {

    Optional<OcnosLdpPeersEntity> findByDeviceId(String deviceId);

    Optional<OcnosLdpPeersEntity> findByDeviceIdAndPeerAddress(String deviceId, String peerAddress);
}
