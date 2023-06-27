package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.RuleEntity;
import org.springframework.stereotype.Repository;

@Repository
public interface RuleRepository extends ArangoRepository<RuleEntity, String> {

    RuleEntity findByDeviceIdAndRuleId(String deviceId, String ruleId);
}
