package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.EventEntity;
import org.springframework.stereotype.Repository;

@Repository
public interface AlarmRepository extends ArangoRepository<EventEntity, String> {

}
