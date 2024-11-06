package com.gsnms.server.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import com.gsnms.server.dto.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

import java.time.Instant;


@Document(collection = "interface_stat")
@Data
@AllArgsConstructor
@NoArgsConstructor


public class InterfaceStatisticsEntity {
    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String deviceId;

    private Object interfaces;

    private Instant timestamp;
}
