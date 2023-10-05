package com.gsnms.server.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

@Document(collection = "polling_interval_entity")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class PollingIntervalEntity {

    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private Integer devicePollingInterval;

    private Integer deviceProcessPollingInterval;

    private String syslogId;

    public PollingIntervalEntity(int devicePollingInterval, int deviceProcessPollingInterval) {
        this.devicePollingInterval = devicePollingInterval;
        this.deviceProcessPollingInterval = deviceProcessPollingInterval;
    }
}