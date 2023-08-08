package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.ServiceTemplateEntity;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ServiceTemplateRepository extends ArangoRepository<ServiceTemplateEntity, String> {

    Optional<ServiceTemplateEntity> findByDeviceIdAndName(String deviceId, String name);

    List<ServiceTemplateEntity> findByDeviceId(String deviceId);

    List<ServiceTemplateEntity> findByDeviceIdIn(List<String> deviceId);
}
