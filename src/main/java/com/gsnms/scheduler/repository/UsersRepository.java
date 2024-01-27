package com.gsnms.scheduler.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.UsersEntity;
import org.springframework.stereotype.Repository;

@Repository
public interface UsersRepository extends ArangoRepository<UsersEntity, String> {
}
