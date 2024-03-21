package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.SnmpCommunityEntity;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SnmpCommunityRepository extends ArangoRepository<SnmpCommunityEntity, String> {

    List<SnmpCommunityEntity> findByDeviceId(String deviceId);

    void deleteByDeviceIdAndCommunity(String deviceId, String community);

    void deleteByDeviceId(String existingDeviceId);
}
