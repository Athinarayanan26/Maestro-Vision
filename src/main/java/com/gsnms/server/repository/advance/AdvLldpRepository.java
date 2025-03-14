package com.gsnms.server.repository.advance;
import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.advance.AdvlldpEntity;

import java.util.Optional;

public interface AdvLldpRepository extends ArangoRepository<AdvlldpEntity,String> {

    Optional<AdvlldpEntity> findByDeviceId(String deviceId);

    // Delete by deviceId directly
    void deleteByDeviceId(String deviceId);
}