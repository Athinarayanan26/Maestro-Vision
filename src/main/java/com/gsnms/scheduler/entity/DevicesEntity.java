package com.gsnms.scheduler.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

@Document(collection = "devices")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class DevicesEntity {

    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String deviceId;

    private String previousOsVersion;

    private String osVersion;

    private String username;

    private String password;

    private String status;

    private Object interfaces;

    private Object lldp;
    
    private String interfaceResult;
    
    private Object piuResult;
    
    private Boolean isPIU;

    private String pingTime;

    private String systemInfo;

    private String systemProcessInfo;

}