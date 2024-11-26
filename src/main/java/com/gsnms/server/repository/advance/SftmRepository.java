package com.gsnms.server.repository.advance;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.advance.IngressEntity;
import com.gsnms.server.entity.advance.SftmEntity;
import org.springframework.stereotype.Repository;

import java.util.Map;
import java.util.Optional;

//@Repository
public interface SftmRepository extends ArangoRepository<SftmEntity,String> {
    Optional<SftmEntity> findByDeviceId(String deviceId);

    // Delete by deviceId directly
    void deleteByDeviceId(String deviceId);
}

