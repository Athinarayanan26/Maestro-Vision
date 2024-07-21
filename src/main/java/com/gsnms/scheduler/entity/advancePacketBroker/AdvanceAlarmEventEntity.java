package com.gsnms.scheduler.entity.advancePacketBroker;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

import java.time.Instant;

@Document(collection = "advance_alarm_events")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class AdvanceAlarmEventEntity {
    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String deviceId;

    private String name;

    private Instant firstEvent;

    private Instant lastEvent;

    private String severity;

    private String currentStatus;

    private String value;

    private String alaramDesc;
}
