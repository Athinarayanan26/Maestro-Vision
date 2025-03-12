package com.gsnms.scheduler.entity.advancePacketBroker;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

import java.util.Map;

@Document(collection = "interface_advance")
@Data
@AllArgsConstructor
@NoArgsConstructor

public class InterfacesEntity {
    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String deviceId;

    private String osVersion;

    private String username;

    private String password;

    private String status;

//    private Object config;
//
//    private Object stat;
//
//    private Object interfacestatus;

    private Object phyStat;

    private Object phyConfig;

    private Object intfconfig;

    private Object intfinfo;

    private Object pcapConfig;

    private Object pcapStatus;
}
