package com.gsnms.server.repo;

import com.gsnms.server.model.IpDraft;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface IpDraftRepository extends MongoRepository<IpDraft, String> {

}