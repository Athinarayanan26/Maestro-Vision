package com.gsnms.scheduler.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.scheduler.entity.InterfacesEntity;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface InterfacesRepository extends ArangoRepository<InterfacesEntity, String> {

    Optional<InterfacesEntity> findByDeviceId(String deviceId);

    List<InterfacesEntity> findByHostname(String deviceId);

    Optional<InterfacesEntity> findByFromLinkNameAndToLinkNameAndDeviceId(String name, String toString, String toString1);

	List<InterfacesEntity> findByHostnameAndFromLinkName(String macAddress, String interfaceName);

	Optional<InterfacesEntity> findByDeviceIdAndDirection(String macAddress, String direction);

    List<InterfacesEntity> findByHostnameAndDirection(String deviceId, String to);
}
