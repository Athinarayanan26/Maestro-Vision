package com.gsnms.scheduler.entity.advancePacketBroker;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.json.JSONObject;
import org.springframework.data.annotation.Id;

@Document(collection = "elag")
@Data
@AllArgsConstructor
@NoArgsConstructor

public class ElagEntity {
    @Id
    private Long id;

    @ArangoId
    private String arangoId;

    private String deviceId;

    private String osVersion;

    private String username;

    private String password;

    private String status;

    private Object config;

    private Object stat;
}
