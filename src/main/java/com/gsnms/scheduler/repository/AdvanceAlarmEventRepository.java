package com.gsnms.scheduler.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.AlarmEventEntity;
import com.gsnms.scheduler.entity.advancePacketBroker.AdvanceAlarmEventEntity;

import java.util.Optional;

public interface AdvanceAlarmEventRepository extends ArangoRepository<AdvanceAlarmEventEntity, String> {
    Optional<AdvanceAlarmEventEntity> findByDeviceIdAndName(String deviceId, String name);

    Optional<AdvanceAlarmEventEntity> findByDeviceIdAndNameAndCurrentStatus(String deviceId, String name, String currentStatus);

}
