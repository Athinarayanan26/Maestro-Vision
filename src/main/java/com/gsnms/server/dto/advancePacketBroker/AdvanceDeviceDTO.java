package com.gsnms.server.dto.advancePacketBroker;
import com.gsnms.server.dto.DeviceDTO;
import com.gsnms.server.entity.IpDraftEntity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor // Add this to provide a no-argument constructor
public class AdvanceDeviceDTO {
    private String id;
    private String ipAddress;
    private String username;
    private String password;
    private String startIp;
    private String endIp;
    private String licenseKey;
    private String osVersionName;

    public static DeviceDTO mapFromIpDraft(IpDraftEntity ipDraft) {
        DeviceDTO deviceDTO = new DeviceDTO();
        deviceDTO.setId(ipDraft.getId());
        deviceDTO.setIpAddress(ipDraft.getIpAddress());
        deviceDTO.setStartIp(ipDraft.getStartIp());
        deviceDTO.setEndIp(ipDraft.getEndIp());
        deviceDTO.setOsVersionName(ipDraft.getOsVersionName());
        return deviceDTO;
    }
}

