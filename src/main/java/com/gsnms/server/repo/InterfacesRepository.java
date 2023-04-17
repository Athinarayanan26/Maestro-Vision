package com.gsnms.server.repo;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.InterfacesEntity;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface InterfacesRepository extends ArangoRepository<InterfacesEntity, String> {

}
