package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.UserAlertEntity;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserAlertRepository extends ArangoRepository<UserAlertEntity, String> {

    List<UserAlertEntity> findByDeviceId(String deviceId);

    Page<UserAlertEntity> findByDeviceId(String deviceId, Pageable paging);

    // Delete by deviceId directly
    void deleteByDeviceId(String deviceId);
}
