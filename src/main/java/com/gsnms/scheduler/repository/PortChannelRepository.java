package com.gsnms.scheduler.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.PortChannelEntity;
import org.springframework.stereotype.Repository;


@Repository
public interface PortChannelRepository extends ArangoRepository<PortChannelEntity, String> {

   PortChannelEntity findByDeviceId(String deviceId);

}
