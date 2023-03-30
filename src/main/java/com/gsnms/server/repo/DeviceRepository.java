package com.gsnms.server.repo;

import com.gsnms.server.model.Device;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DeviceRepository extends MongoRepository<Device, String> {

    List<Device> findByDeviceIpIn(List<String> deviceIps);

}