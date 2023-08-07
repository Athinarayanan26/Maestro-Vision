package com.gsnms.server.repository;

import com.gsnms.server.entity.AllEventsEntity;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface EventsRepository extends MongoRepository<AllEventsEntity, String> {
}
