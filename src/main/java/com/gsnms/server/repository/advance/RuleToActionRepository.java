package com.gsnms.server.repository.advance;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.advance.ActionsEntity;
import com.gsnms.server.entity.advance.RuleToActionEntity;

import java.util.Optional;

public interface RuleToActionRepository extends ArangoRepository<RuleToActionEntity,String> {
    Optional<RuleToActionEntity> findByDeviceId(String deviceId);

    // Delete by deviceId directly
    void deleteByDeviceId(String deviceId);
}
