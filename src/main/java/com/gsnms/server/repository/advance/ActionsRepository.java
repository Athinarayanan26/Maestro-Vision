package com.gsnms.server.repository.advance;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.advance.ActionsEntity;
import org.springframework.stereotype.Repository;

import java.util.Optional;
@Repository
public interface ActionsRepository extends ArangoRepository<ActionsEntity,String> {
    Optional<ActionsEntity> findByDeviceId(String deviceId);

    // Delete by deviceId directly
    void deleteByDeviceId(String deviceId);
}
