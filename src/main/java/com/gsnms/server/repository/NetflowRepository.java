package com.gsnms.server.repository;


import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.AdvanceDeviceEntity;
import com.gsnms.server.entity.NetflowEntity;

import java.util.Optional;
import java.util.concurrent.Future;

public interface NetflowRepository extends ArangoRepository<NetflowEntity, String> {

//    Future<Object> findByDeviceId(String deviceId);

    Optional<NetflowEntity> findByDeviceId(String deviceId);
}
