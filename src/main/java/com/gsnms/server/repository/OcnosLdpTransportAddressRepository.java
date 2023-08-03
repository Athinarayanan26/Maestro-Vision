package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.OcnosLdpTransportAddressEntity;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface OcnosLdpTransportAddressRepository extends ArangoRepository<OcnosLdpTransportAddressEntity, String> {

    Optional<OcnosLdpTransportAddressEntity> findByDeviceIdAndLabelSpaceIdentifier(String deviceId, String labelSpaceIdentifier);

    OcnosLdpTransportAddressEntity findByDeviceId(String deviceId);
}
