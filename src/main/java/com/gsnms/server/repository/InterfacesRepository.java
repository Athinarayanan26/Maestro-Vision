package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.InterfacesEntity;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface InterfacesRepository extends ArangoRepository<InterfacesEntity, String> {

    Iterable<InterfacesEntity> findByDirection(String direction);

    List<InterfacesEntity> findByFromLinkNameOrToLinkName(String fromDeviceId, String toDeviceId);
}
