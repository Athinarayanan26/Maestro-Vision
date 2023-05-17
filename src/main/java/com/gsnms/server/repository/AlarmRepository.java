package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.AlarmEntity;
import org.springframework.stereotype.Repository;

@Repository
public interface AlarmRepository extends ArangoRepository<AlarmEntity, String> {

}
