package com.gsnms.server.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import com.gsnms.server.dto.DeviceDTO;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

@Document(collection = "ipDraft")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class IpDraftEntity {

    @Id
    private String id;

    @ArangoId // db document field: _id
    private String arangoId;

    private String ipAddress;

    private String startIp;

    private String endIp;

    private String osVersionName;

    public static IpDraftEntity mapFromDeviceDTO(DeviceDTO deviceDTO) {
        IpDraftEntity ipDraft = new IpDraftEntity();
        ipDraft.setIpAddress(deviceDTO.getIpAddress());
        ipDraft.setStartIp(deviceDTO.getStartIp());
        ipDraft.setEndIp(deviceDTO.getEndIp());
        ipDraft.setOsVersionName(deviceDTO.getOsVersionName());
        return ipDraft;
    }

}