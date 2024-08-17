package com.gsnms.server.entity.advance;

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
public class AdvanceDeviceEntity {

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


    private SystemEntity systemInfo;

//    private Object systemInfo;

    //  private Object license;

    // private Object systemLog;

    private Object systemStatus;

    //    private Object Interface;
    private Object interfaceConfig;

    private Object interfaceStat;

    private Object interfaceStatus;

    // private object netflow

}
