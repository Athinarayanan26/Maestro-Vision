package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.RuleEntity;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RuleRepository extends ArangoRepository<RuleEntity, String> {

    RuleEntity findByDeviceIdAndMapIdAndRuleId(String deviceId, String mapId, String ruleId);

    List<RuleEntity> findByDeviceIdAndMapId(String deviceId, String mapId);

    List<RuleEntity> findByDeviceIdIn(List<String> deviceId);
}
