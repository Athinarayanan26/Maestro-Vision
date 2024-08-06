package com.gsnms.server.repository.advance;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.advance.AdvanceDeviceLicenseEntity;
import org.springframework.stereotype.Repository;

@Repository
public interface AdvanceDeviceLicenseRepository extends ArangoRepository<AdvanceDeviceLicenseEntity, String> {
}
