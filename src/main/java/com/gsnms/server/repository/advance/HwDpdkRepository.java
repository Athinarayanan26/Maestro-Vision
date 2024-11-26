package com.gsnms.server.repository.advance;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.advance.HwDpdkEntity;

import java.util.Optional;

public interface HwDpdkRepository extends ArangoRepository<HwDpdkEntity,String> {
    Optional<HwDpdkEntity> findByDeviceId(String deviceId);

    // Delete by deviceId directly
    void deleteByDeviceId(String deviceId);
}
