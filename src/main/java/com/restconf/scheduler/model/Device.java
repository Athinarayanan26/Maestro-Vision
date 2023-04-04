package com.restconf.scheduler.model;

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
public class Device {

    @Id // db document field: _key
    private String id;

    @ArangoId // db document field: _id
    private String arangoId;

    private String deviceId;

    private String osVersion;

    private Object interfaces;

    private Object lldp;
}
