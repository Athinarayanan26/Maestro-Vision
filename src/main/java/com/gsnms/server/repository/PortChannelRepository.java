package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.PortChannelEntity;
import org.springframework.stereotype.Repository;

@Repository
public interface PortChannelRepository extends ArangoRepository<PortChannelEntity, String> {
}
