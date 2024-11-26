package com.gsnms.server.repository.advance;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.advance.SfrsyslogEntity;
import com.gsnms.server.entity.advance.SftmEntity;

import java.util.Map;
import java.util.Optional;

public interface SfrsyslogRepository extends ArangoRepository<SfrsyslogEntity,String> {
    Optional<SfrsyslogEntity> findByDeviceId(String deviceId);

    // Delete by deviceId directly
    void deleteByDeviceId(String deviceId);
}
