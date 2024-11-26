package com.gsnms.server.repository.advance;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.advance.Gtpv2Entity;

import java.util.Optional;

public interface Gtpv2Repository extends ArangoRepository<Gtpv2Entity,String>  {
    Optional<Gtpv2Entity> findByDeviceId(String deviceId);

    // Delete by deviceId directly
    void deleteByDeviceId(String deviceId);
}
