package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.OcnosLdpL2VPNEntity;
import org.springframework.stereotype.Repository;

@Repository
public interface OcnosLdpL2VPNRepository extends ArangoRepository<OcnosLdpL2VPNEntity, String> {
}
