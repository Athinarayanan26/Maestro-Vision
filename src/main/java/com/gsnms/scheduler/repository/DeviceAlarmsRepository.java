package com.gsnms.scheduler.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.DeviceAlarmsEntity;
import org.springframework.stereotype.Repository;

@Repository
public interface DeviceAlarmsRepository extends ArangoRepository<DeviceAlarmsEntity, String> {
}
