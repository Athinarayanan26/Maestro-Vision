package com.restconf.scheduler.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.restconf.scheduler.model.Interfaces;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface InterfacesRepository extends ArangoRepository<Interfaces, String> {

    Optional<Interfaces> findByDeviceId(String deviceId);

    Optional<Interfaces> findByNameAndDeviceId(String name, String deviceId);

    List<Interfaces> findByHostname(String deviceId);
}
