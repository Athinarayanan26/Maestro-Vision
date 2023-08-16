package com.gsnms.server.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

import java.time.Instant;

@Document(collection = "alert_notification")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class AlertNotificationEntity {

    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String teamsUrl;

    private String slackUrl;

    private Instant createdDate;

    private Instant updatedDate;
}
