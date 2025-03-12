package com.gsnms.scheduler.entity.advancePacketBroker;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

@Document(collection = "apbdevices")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class AdvancePBDeviceEntity {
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

    private Object systemInfo;

    private Object interfaceConfig;

    private Object interfaceStat;

    private Object interfaceStatus;

    private Object systemStatus;

    private String pingTime;

}
