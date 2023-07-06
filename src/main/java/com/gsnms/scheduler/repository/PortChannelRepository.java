package com.gsnms.scheduler.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.PortChannelEntity;
import org.springframework.stereotype.Repository;

import java.util.Optional;


@Repository
public interface PortChannelRepository extends ArangoRepository<PortChannelEntity, String> {

   Optional<PortChannelEntity> findByDeviceId(String deviceId);

}
