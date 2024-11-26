package com.gsnms.server.repository;


import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.InterfaceEdgeEntity;
import com.gsnms.server.entity.InterfacesEntity;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface InterfaceEdgeRepository extends ArangoRepository<InterfaceEdgeEntity, String> {

    Iterable<InterfaceEdgeEntity> findByStatus(String active);

    List<InterfaceEdgeEntity> findByFromOrTo(InterfacesEntity interfacesEntity, InterfacesEntity interfacesEntity1);

    //List<InterfaceEdgeEntity> findByFromOrTo(List<InterfacesEntity> interfacesEntityList, List<InterfacesEntity> interfacesEntityList1);
}
