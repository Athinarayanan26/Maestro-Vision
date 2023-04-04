package com.restconf.scheduler.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.restconf.scheduler.model.Interfaces;
import org.springframework.stereotype.Repository;

@Repository
public interface InterfacesRepository extends ArangoRepository<Interfaces, String> {
}
