package com.gsnms.server.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import com.gsnms.server.dto.SnmpTrapDTO;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

import java.util.Optional;

@Document(collection = "snmp_trap")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class
SnmpTrapEntity {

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

    public static SnmpTrapEntity getSnmpTrapObject(Optional<SnmpTrapEntity> snmpTrapEntityOptional, SnmpTrapDTO snmpTrapDTO) {
        SnmpTrapEntity snmpTrapEntity = new SnmpTrapEntity();
        if (snmpTrapEntityOptional.isPresent()) {
            snmpTrapEntity = snmpTrapEntityOptional.get();
        } else
            snmpTrapEntity.setVersion(snmpTrapDTO.getVersion());
        snmpTrapEntity.setDestIpAddress(snmpTrapDTO.getDestIpAddress());
        snmpTrapEntity.setCommunity(snmpTrapDTO.getCommunity());
        snmpTrapEntity.setDestPort(snmpTrapDTO.getDestPort());
        snmpTrapEntity.setCommunity(snmpTrapDTO.getCommunity());
        snmpTrapEntity.setDeviceId(snmpTrapDTO.getDeviceId());
        snmpTrapEntity.setVrf(snmpTrapDTO.getVrf());
        return snmpTrapEntity;
    }
}