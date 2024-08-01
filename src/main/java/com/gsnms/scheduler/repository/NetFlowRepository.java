package com.gsnms.scheduler.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.advancePacketBroker.NetflowEntity;

public interface NetFlowRepository extends ArangoRepository<NetflowEntity,String> {
}
