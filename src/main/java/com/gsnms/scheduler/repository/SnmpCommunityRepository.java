package com.gsnms.scheduler.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.SnmpCommunityEntity;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SnmpCommunityRepository extends ArangoRepository<SnmpCommunityEntity, String> {

    List<SnmpCommunityEntity> findByDeviceId(String deviceId);

    void deleteByCommunity(String community);
}
