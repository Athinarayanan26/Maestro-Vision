package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.IpDraftEntity;
import org.springframework.stereotype.Repository;

@Repository
public interface IpDraftRepository extends ArangoRepository<IpDraftEntity, String> {

}