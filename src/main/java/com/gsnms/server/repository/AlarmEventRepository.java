package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.AlarmEventEntity;
import org.springframework.stereotype.Repository;

@Repository
public interface AlarmEventRepository extends ArangoRepository<AlarmEventEntity, String> {

}
