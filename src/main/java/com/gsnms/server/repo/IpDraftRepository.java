package com.gsnms.server.repo;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.IpDraft;
import org.springframework.stereotype.Repository;

@Repository
public interface IpDraftRepository extends ArangoRepository<IpDraft, String> {

}