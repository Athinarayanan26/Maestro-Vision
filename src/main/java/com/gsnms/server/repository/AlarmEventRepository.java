package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.AlarmEventEntity;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AlarmEventRepository extends ArangoRepository<AlarmEventEntity, String> {

    List<AlarmEventEntity> findByDeviceIdAndName(String deviceId, String name);

    List<AlarmEventEntity> findByDeviceId(String deviceId);

    Long countByCurrentStatus(String currentStatus);

    long count();

    List<AlarmEventEntity> findByDeviceIdIn(List<String> deviceId);

    List<AlarmEventEntity> findByDeviceIdContainingOrNameContainingIgnoreCase(String deviceId, String name);

    // Delete by deviceId directly
    void deleteByDeviceId(String deviceId);
}
