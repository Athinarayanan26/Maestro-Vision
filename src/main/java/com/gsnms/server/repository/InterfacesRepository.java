package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.InterfacesEntity;
import org.springframework.stereotype.Repository;

@Repository
public interface InterfacesRepository extends ArangoRepository<InterfacesEntity, String> {

    Iterable<InterfacesEntity> findByHostnameAndDirection(String deviceId, String hostname);

    Iterable<InterfacesEntity> findByDirection(String direction);
}
