package com.gsnms.server.repository.advance;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.advance.IpReassEntity;

import java.util.Optional;

public interface IpReassRepository extends ArangoRepository<IpReassEntity,String> {

    Optional<IpReassEntity> findByDeviceId(String deviceId);

    // Delete by deviceId directly
    void deleteByDeviceId(String deviceId);

}
