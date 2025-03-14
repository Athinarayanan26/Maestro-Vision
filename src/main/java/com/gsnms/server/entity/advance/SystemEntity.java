package com.gsnms.server.entity.advance;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

import java.util.Map;

@Document(collection = "system")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class SystemEntity {
    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String deviceId;

    private String previousOsVersion;

    private String osVersion;

    private String username;

    private String status;


    private Object info;

    private Object slot;

    private Object systemstatus;

    private Object sfcfg;

    private Object sfrestmem;

    private Object sysmode;

    private Object systemConfigStatus;

    private Object config;

    private Object FusionNos;

    private Object syncdrop;
}
