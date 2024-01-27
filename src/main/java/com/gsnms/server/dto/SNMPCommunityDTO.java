package com.gsnms.server.dto;

import com.gsnms.server.entity.SnmpCommunityEntity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SNMPCommunityDTO {

    private String deviceId;

    private String community;

    private String type;

    public SNMPCommunityDTO(SnmpCommunityEntity snmpCommunityEntity) {
        this.deviceId = snmpCommunityEntity.getDeviceId();
        this.community = snmpCommunityEntity.getCommunity();
        this.type = snmpCommunityEntity.getType();
    }
}