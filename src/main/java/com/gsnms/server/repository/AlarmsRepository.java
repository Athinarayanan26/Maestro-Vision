package com.gsnms.server.repository;

import com.gsnms.server.entity.AlarmsEntity;
import org.springframework.data.domain.Pageable;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AlarmsRepository extends MongoRepository<AlarmsEntity, String> {

    List<AlarmsEntity> findBySourceIp(String deviceId, Pageable paging);

    List<AlarmsEntity> findBySourceIp(String deviceId);

    List<AlarmsEntity> findBySourceIpAndSourceContainingOrMessageContaining(String deviceId, String searchBy, String searchBy1, Pageable paging);
}
