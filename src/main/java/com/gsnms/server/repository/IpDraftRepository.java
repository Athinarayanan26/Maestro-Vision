package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.IpDraftEntity;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface IpDraftRepository extends ArangoRepository<IpDraftEntity, String> {

    List<IpDraftEntity> findByIpAddressIn(List<String> deviceId);
}