package com.gsnms.server.repository.advance;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.advance.AdvanceEventEntity;
import org.springframework.stereotype.Repository;

@Repository
public interface AdvanceAlarmRepository extends ArangoRepository<AdvanceEventEntity,String> {

    // Delete by deviceId directly
    void deleteByDeviceId(String deviceId);
}
