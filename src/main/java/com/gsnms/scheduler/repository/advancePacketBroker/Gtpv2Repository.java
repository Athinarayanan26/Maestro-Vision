package com.gsnms.scheduler.repository.advancePacketBroker;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.advancePacketBroker.Gtpv2Entity;

import java.util.Optional;

public interface Gtpv2Repository extends ArangoRepository<Gtpv2Entity,String> {
    Optional<Gtpv2Entity> findByDeviceId(String deviceId);
}