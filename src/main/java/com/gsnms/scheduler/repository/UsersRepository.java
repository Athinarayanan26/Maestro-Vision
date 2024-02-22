package com.gsnms.scheduler.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.UsersEntity;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface UsersRepository extends ArangoRepository<UsersEntity, String> {
    List<UsersEntity> findByDeviceId(String deviceId);t
}
