package com.gsnms.server.repository;

import com.arangodb.springframework.annotation.Query;
import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.RefreshTokenEntity;
import com.gsnms.server.entity.UsersEntity;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface RefreshTokenRepository extends ArangoRepository<RefreshTokenEntity, String> {

    Optional<RefreshTokenEntity> findByToken(String token);

    int deleteByUser(UsersEntity user);

    @Query("RETURN LENGTH(FOR token IN refresh_token FILTER token.token == @token REMOVE token IN refresh_token)")
    int deleteByToken(@Param("token") String token);
}
