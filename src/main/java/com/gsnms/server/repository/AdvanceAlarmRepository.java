package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.AdvanceEventEntity;
import com.gsnms.server.entity.EventEntity;
import org.springframework.stereotype.Repository;

@Repository
public interface AdvanceAlarmRepository extends ArangoRepository<AdvanceEventEntity,String> {
}
