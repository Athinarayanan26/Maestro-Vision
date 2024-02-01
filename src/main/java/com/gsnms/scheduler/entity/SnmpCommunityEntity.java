package com.gsnms.scheduler.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import com.gsnms.scheduler.dto.SnmpCommunityResponseDTO;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

@Document(collection = "snmp_community")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class SnmpCommunityEntity {

    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String deviceId;

    private String community;

    private String type;

    public SnmpCommunityEntity(SnmpCommunityResponseDTO snmpCommunityResponseDTO) {
        this.deviceId = snmpCommunityResponseDTO.getDeviceId();
        this.community = snmpCommunityResponseDTO.getCommunity();
        this.type = snmpCommunityResponseDTO.getType();
    }
}
