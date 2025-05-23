package com.gsnms.server.repository;

import com.arangodb.springframework.annotation.Query;
import com.arangodb.springframework.repository.ArangoRepository;
import com.gsnms.server.entity.EventLogsEntity;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface EventRepository extends ArangoRepository<EventLogsEntity, String> {

    // Delete by deviceId directly
    void deleteByDeviceId(String deviceId);

    @Query("FOR log IN eventlogs SORT log.EventTime DESC LIMIT @offset, @size RETURN log")
    List<EventLogsEntity> findAllPaginated(@Param("offset") int offset, @Param("size") int size);

    // Count total logs
    @Query("RETURN LENGTH(eventlogs)")
    long countAllLogs();

    // Delete all logs
    @Query("FOR log IN eventlogs REMOVE log IN eventlogs")
    void deleteAllLogs();
}
