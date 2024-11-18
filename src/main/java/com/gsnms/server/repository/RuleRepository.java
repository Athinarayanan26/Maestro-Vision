package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.RuleEntity;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RuleRepository extends ArangoRepository<RuleEntity, String> {

    RuleEntity findByDeviceIdAndMapIdAndRuleId(String deviceId, String mapId, Long ruleId);

    Page<RuleEntity> findByDeviceIdAndMapId(String deviceId, String mapId, Pageable paging);

//    List<RuleEntity> findByDeviceIdAndMapId(String deviceId, String mapId, Pageable pageable);


    List<RuleEntity> findByDeviceIdIn(List<String> deviceId);

    List<RuleEntity> findByDeviceIdAndMapId(String deviceId, String mapId);

    List<RuleEntity> findByDeviceIdAndRuleIdIn(String deviceId, List<Long> ruleList);

    List<RuleEntity> findByDeviceId(String deviceId);

    void deleteByDeviceId(String existingDeviceId);

    List<RuleEntity> findByDeviceIdAndMapIdAndRuleIdIn(String deviceId, String mapId, List<Long> ruleList);
}
