package com.gsnms.scheduler.model;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

@Document("devices")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Devices {

    @Id
    private String id;

    @ArangoId // db document field: _id
    private String arangoId;

    private String deviceId;

    private String previousOsVersion;

    private String osVersion;

    private String username;

    private String password;

    private Object interfaces;

    private Object lldp;

}
