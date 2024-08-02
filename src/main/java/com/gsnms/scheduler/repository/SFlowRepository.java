package com.gsnms.scheduler.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.advancePacketBroker.SflowEntity;

public interface SFlowRepository extends ArangoRepository<SflowEntity,String> {
}
