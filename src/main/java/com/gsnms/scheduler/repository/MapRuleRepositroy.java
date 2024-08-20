package com.gsnms.scheduler.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.MapRuleEntity;
import org.springframework.stereotype.Repository;

@Repository
public interface MapRuleRepositroy extends ArangoRepository<MapRuleEntity, String> {
}
