package com.gsnms.scheduler.entity.advancePacketBroker;

import com.arangodb.springframework.annotation.ArangoId;
import org.springframework.data.annotation.Id;

import java.time.Instant;

import com.arangodb.springframework.annotation.Document;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

@Document(collection = "system_advance_stat")
@Data
@AllArgsConstructor
@NoArgsConstructor

public class SystemStatisticsEntity {

    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String deviceId;

    private Object systems;

    private Instant timestamp;
}
