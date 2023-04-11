package com.gsnms.server.repo;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.UserEntity;
import org.springframework.stereotype.Repository;

@Repository
public interface UserRepository extends ArangoRepository<UserEntity, String> {
}
