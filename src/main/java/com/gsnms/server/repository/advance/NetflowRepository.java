package com.gsnms.server.repository.advance;


import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.advance.NetflowEntity;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface NetflowRepository extends ArangoRepository<NetflowEntity, String> {

//    Future<Object> findByDeviceId(String deviceId);

    Optional<NetflowEntity> findByDeviceId(String deviceId);

    // Delete by deviceId directly
    void deleteByDeviceId(String deviceId);
}
