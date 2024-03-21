package com.gsnms.server.dto;

import com.gsnms.server.entity.SnmpTrapEntity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SnmpTrapDTO {

    private String deviceId;

    private String version;

    private String destIpAddress;

    private String destPort;

    private String vrf;

    private String community;

    public SnmpTrapDTO(SnmpTrapEntity snmpTrapEntity) {
        this.deviceId = snmpTrapEntity.getDeviceId();
        this.version = snmpTrapEntity.getVersion();
        this.destIpAddress = snmpTrapEntity.getDestIpAddress();
        this.destPort = snmpTrapEntity.getDestPort();
        this.vrf = snmpTrapEntity.getVrf();
        this.community = snmpTrapEntity.getCommunity();
    }
}