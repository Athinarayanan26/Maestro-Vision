package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.PortChannelEntity;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PortChannelRepository extends ArangoRepository<PortChannelEntity, String> {
    
    List<PortChannelEntity> findByDeviceIdIn(List<String> deviceId);

    List<PortChannelEntity> findByDeviceId(String deviceId);

    void deleteByDeviceId(String existingDeviceId);
}
