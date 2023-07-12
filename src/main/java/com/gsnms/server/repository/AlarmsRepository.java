package com.gsnms.server.repository;

import com.gsnms.server.entity.AlarmsEntity;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AlarmsRepository extends MongoRepository<AlarmsEntity, String> {
}
