package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.XConnectEntity;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface XconnectRepository extends ArangoRepository<XConnectEntity, String> {

    Iterable<XConnectEntity> findByDeviceId(String deviceId);

    Optional<XConnectEntity> findByConnectionName(String connectionName);

    List<XConnectEntity> findByDeviceIdIn(List<String> deviceId);
}
