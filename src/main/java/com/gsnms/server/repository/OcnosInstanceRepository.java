package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.OcnosOspfInstanceEntity;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface OcnosInstanceRepository extends ArangoRepository<OcnosOspfInstanceEntity, String> {

    Optional<OcnosOspfInstanceEntity> findByDeviceIdAndOspfId(String deviceId, String ospfId);

    List<OcnosOspfInstanceEntity> findByDeviceId(String deviceId);
}
