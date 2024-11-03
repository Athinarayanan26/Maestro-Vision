package com.gsnms.server.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

import java.time.Instant;

@Document(collection = "events")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class EventEntity {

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

    private String details;
}
