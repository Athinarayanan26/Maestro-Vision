package com.gsnms.scheduler.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.model.Interfaces;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface InterfacesRepository extends ArangoRepository<Interfaces, String> {

    Optional<Interfaces> findByDeviceId(String deviceId);

    List<Interfaces> findByHostname(String deviceId);

    Optional<Interfaces> findByFromLinkNameAndToLinkNameAndDeviceId(String name, String toString, String toString1);
}
