package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.PollingIntervalEntity;
import org.springframework.stereotype.Repository;

@Repository
public interface PollingIntervalRepository extends ArangoRepository<PollingIntervalEntity, String> {
}