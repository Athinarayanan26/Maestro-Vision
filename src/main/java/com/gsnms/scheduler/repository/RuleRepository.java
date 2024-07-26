package com.gsnms.scheduler.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.RuleEntity;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RuleRepository extends ArangoRepository<RuleEntity, String> {

    List<RuleEntity> findByDeviceId(String deviceId);

    RuleEntity findByDeviceIdAndRuleIdAndMapId(String deviceId, Long ruleId, String mapId);

    List<RuleEntity> findByDeviceIdAndMapId(String deviceId, String mapId);

    List<RuleEntity> findByDeviceIdAndMapIdIn(String deviceId, List<String> mapEntityList);

    boolean existsByDeviceIdAndMapId(String deviceId, String mapId);

    //RuleEntity findByDeviceIdAndMapId(String deviceId, String mapId);
}
