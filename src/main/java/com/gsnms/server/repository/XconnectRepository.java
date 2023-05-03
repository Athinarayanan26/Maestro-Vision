package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.XConnectEntity;
import org.springframework.stereotype.Repository;

@Repository
public interface XconnectRepository extends ArangoRepository<XConnectEntity, String> {

    Iterable<XConnectEntity> findByDeviceId(String deviceId);
}
