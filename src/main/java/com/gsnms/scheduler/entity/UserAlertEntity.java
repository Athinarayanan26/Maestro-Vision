package com.gsnms.scheduler.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

import java.time.Instant;

@Document(collection = "user_alert")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class UserAlertEntity {

    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String deviceId;

    private String value;

    private String severity;

    private Instant createdDate;

    private Instant updatedDate;

}
