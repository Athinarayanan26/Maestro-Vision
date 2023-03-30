package com.gsnms.server.model;

import com.gsnms.server.dto.DeviceDTO;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "ipDraft")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class IpDraft {

    @Id
    private String id;

    private String ipAddress;

    private String startIp;

    private String endIp;

    public static IpDraft mapFromDeviceDTO(DeviceDTO deviceDTO) {
        IpDraft ipDraft = new IpDraft();
        ipDraft.setIpAddress(deviceDTO.getIpAddress());
        ipDraft.setStartIp(deviceDTO.getStartIp());
        ipDraft.setEndIp(deviceDTO.getEndIp());
        return ipDraft;
    }

}