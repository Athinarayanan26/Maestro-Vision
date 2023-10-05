package com.gsnms.server.repository;

import com.gsnms.server.entity.AllEventsEntity;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface EventsRepository extends MongoRepository<AllEventsEntity, String> {

    Page<AllEventsEntity> findBySourceIp(String deviceId, Pageable paging);

    List<AllEventsEntity> findBySourceIp(String deviceId);

    Page<AllEventsEntity> findBySourceIpAndSourceContainingOrMessageContaining(String deviceId, String searchBy, String searchBy1, Pageable paging);
}
