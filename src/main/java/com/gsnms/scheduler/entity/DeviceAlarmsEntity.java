package com.gsnms.scheduler.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

@Document(collection = "device_alarms")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class DeviceAlarmsEntity {

    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String deviceId;

    private String alarmType;

    private String createdDate;

    private String description;

    private String property;

    private String name;

    private String value;
}
