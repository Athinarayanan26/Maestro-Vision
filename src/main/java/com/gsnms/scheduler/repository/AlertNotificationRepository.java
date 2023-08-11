package com.gsnms.scheduler.repository;


import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.AlertNotificationEntity;
import org.springframework.stereotype.Repository;

@Repository
public interface AlertNotificationRepository extends ArangoRepository<AlertNotificationEntity, String> {
}
