package com.gsnms.server.entity.advance;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

import java.time.Instant;

@Document(collection = "advance_events")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class AdvanceEventEntity {
    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String deviceId;

    private String alarmType;

    private Instant createdDate;

    private String description;

    private String status;

    private String result;
}
