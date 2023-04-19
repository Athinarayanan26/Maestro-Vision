package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.RefreshTokenEntity;
import com.gsnms.server.entity.UserEntity;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface RefreshTokenRepository extends ArangoRepository<RefreshTokenEntity, String> {

    Optional<RefreshTokenEntity> findByToken(String token);

    int deleteByUser(UserEntity user);
}
