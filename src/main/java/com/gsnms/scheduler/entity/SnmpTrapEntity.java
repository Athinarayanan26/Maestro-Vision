package com.gsnms.scheduler.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

import java.util.Optional;

@Document(collection = "snmp_trap")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class SnmpTrapEntity {

    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String deviceId;

    private String version;

    private String destIpAddress;

    private String destPort;

    private String vrf;

    private String community;

    private Boolean isCli;

}
