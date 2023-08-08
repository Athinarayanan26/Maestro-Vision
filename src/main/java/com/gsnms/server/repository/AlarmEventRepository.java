package com.gsnms.server.repository;

import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.AlarmEventEntity;
import org.springframework.data.domain.Page;
import org.springframework.stereotype.Repository;

import org.springframework.data.domain.Pageable;
import java.util.List;
import java.util.Optional;

@Repository
public interface AlarmEventRepository extends ArangoRepository<AlarmEventEntity, String> {

    List<AlarmEventEntity> findByDeviceIdAndName(String deviceId, String name);

    List<AlarmEventEntity> findByDeviceId(String deviceId);

    List<AlarmEventEntity> findByName(String name);

   // List<AlarmEventEntity> findTop5ByOrderByFirstEventDesc();

    Page<AlarmEventEntity> findTop5ByOrderByFirstEventDesc(Pageable pageable);

    Long countByCurrentStatus(String currentStatus);

    long count();

   // List<AlarmEventEntity> findFirstByOrderByFirstEventDesc();


}
