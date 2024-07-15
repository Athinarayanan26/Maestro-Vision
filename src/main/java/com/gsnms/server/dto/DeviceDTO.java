package com.gsnms.server.dto;

import com.gsnms.server.entity.IpDraftEntity;
import lombok.Data;

import java.util.List;
import java.util.stream.Collectors;

@Data
public class DeviceDTO {

    private String id;

    private String ipAddress;

    private String username;

    private String password;

    private String startIp;

    private String endIp;

    private String licenseKey;

    private String osVersionName;

    public static List<DeviceDTO> mapFromIpDrafts(List<IpDraftEntity> ipDrafts) {
        return ipDrafts.stream().map(DeviceDTO::mapFromIpDraft).collect(Collectors.toList());
    }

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