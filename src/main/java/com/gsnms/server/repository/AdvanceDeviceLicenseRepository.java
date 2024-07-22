package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.AdvanceDeviceLicenseEntity;
import org.springframework.stereotype.Repository;

@Repository
public interface AdvanceDeviceLicenseRepository extends ArangoRepository<AdvanceDeviceLicenseEntity, String> {
}
