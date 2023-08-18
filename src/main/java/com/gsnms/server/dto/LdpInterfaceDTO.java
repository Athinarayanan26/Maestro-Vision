package com.gsnms.server.dto;

import com.gsnms.server.entity.DevicesEntity;
import com.gsnms.server.entity.OcnosLdpInterfaceEntity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class LdpInterfaceDTO {

    private String deviceId;

    private String name;

    private String enableLdpIpv4;

    private String enableLdpIpv6;

    private String multicastHelloDisable;

    private String maximumPduLength;

    private String ldpIgpSyncDelayInterval;

    private String helloInterval;

    private String helloHoldtime;

    private String keepaliveTimeout;

    private String keepaliveInterval;
    
    private String interfaceAdvertisementMode;

    private String interfaceRetentionMode;

    public LdpInterfaceDTO(OcnosLdpInterfaceEntity ocnosLdpInterfaceEntity) {
        this.deviceId = ocnosLdpInterfaceEntity.getDeviceId();
        this.name = ocnosLdpInterfaceEntity.getName();
        this.enableLdpIpv4 = ocnosLdpInterfaceEntity.getConfig().getEnableLdpIpv4();
        this.enableLdpIpv6 = ocnosLdpInterfaceEntity.getConfig().getEnableLdpIpv6();
        this.multicastHelloDisable = ocnosLdpInterfaceEntity.getConfig().getMulticastHelloDisable();
        this.maximumPduLength = ocnosLdpInterfaceEntity.getConfig().getMaximumPduLength();
        this.ldpIgpSyncDelayInterval = ocnosLdpInterfaceEntity.getConfig().getLdpIgpSyncDelayInterval();
        this.helloInterval = ocnosLdpInterfaceEntity.getHelloTimers().getHelloInterval();
        this.helloHoldtime = ocnosLdpInterfaceEntity.getHelloTimers().getHelloHoldtime();
        this.keepaliveTimeout = ocnosLdpInterfaceEntity.getSessionTimers().getKeepaliveTimeout();
        this.keepaliveInterval = ocnosLdpInterfaceEntity.getSessionTimers().getKeepaliveInterval();
        this.interfaceAdvertisementMode = ocnosLdpInterfaceEntity.getLabelManagement().getInterfaceAdvertisementMode();
        this.interfaceRetentionMode = ocnosLdpInterfaceEntity.getLabelManagement().getInterfaceRetentionMode();
    }

    public static List<LdpInterfaceDTO> getLdpInterfaceList(List<OcnosLdpInterfaceEntity> ocnosLdpInterfaceEntities) {
        List<LdpInterfaceDTO> ldpInterfaceDTOList = new ArrayList<>();
        for (OcnosLdpInterfaceEntity ocnosLdpInterfaceEntity : ocnosLdpInterfaceEntities) {
            ldpInterfaceDTOList.add(new LdpInterfaceDTO(ocnosLdpInterfaceEntity));
        }
        return ldpInterfaceDTOList;
    }

    public static LdpInterfaceDTO getLdpInterfaceDTOObj(DevicesEntity devicesEntity, String name) {
        LdpInterfaceDTO ldpInterfaceDTO = new LdpInterfaceDTO();
        ldpInterfaceDTO.setDeviceId(devicesEntity.getDeviceId());
        ldpInterfaceDTO.setName(name);
        ldpInterfaceDTO.setEnableLdpIpv4("true");
        ldpInterfaceDTO.setEnableLdpIpv6("true");
        ldpInterfaceDTO.setMulticastHelloDisable("false");
        ldpInterfaceDTO.setMaximumPduLength("4096");
        ldpInterfaceDTO.setLdpIgpSyncDelayInterval("60");
        ldpInterfaceDTO.setHelloInterval("40");
        ldpInterfaceDTO.setHelloHoldtime("600");
        ldpInterfaceDTO.setKeepaliveTimeout("200");
        ldpInterfaceDTO.setKeepaliveInterval("50");
        ldpInterfaceDTO.setInterfaceAdvertisementMode("downstream-on-demand");
        ldpInterfaceDTO.setInterfaceRetentionMode("conservative");

        return ldpInterfaceDTO;
    }
}
