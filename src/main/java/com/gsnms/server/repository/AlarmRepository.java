package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.EventEntity;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AlarmRepository extends ArangoRepository<EventEntity, String> {

    List<EventEntity> findByDeviceIdIn(List<String> deviceId);

    List<EventEntity> findByDeviceId(String deviceId);

    // Delete by deviceId directly
    void deleteByDeviceId(String deviceId);


}
