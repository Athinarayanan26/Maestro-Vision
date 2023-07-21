package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OcnosLdpInterfaceConfigDTO {

    private String enableLdpIpv4;

    private String enableLdpIpv6;

    private String multicastHelloDisable;

    private String maximumPduLength;

    private String ldpIgpSyncDelayInterval;

    public static OcnosLdpInterfaceConfigDTO getOcnosLdpInterfaceConfigDTOObj(LdpInterfaceDTO ldpInterfaceDTO) {
        OcnosLdpInterfaceConfigDTO ocnosLdpInterfaceConfigDTO = new OcnosLdpInterfaceConfigDTO();
        ocnosLdpInterfaceConfigDTO.setEnableLdpIpv4(ldpInterfaceDTO.getEnableLdpIpv4() != null ? ldpInterfaceDTO.getEnableLdpIpv4() : null);
        ocnosLdpInterfaceConfigDTO.setEnableLdpIpv6(ldpInterfaceDTO.getEnableLdpIpv6() != null ? ldpInterfaceDTO.getEnableLdpIpv6() : null);
        ocnosLdpInterfaceConfigDTO.setMulticastHelloDisable(ldpInterfaceDTO.getMulticastHelloDisable() != null ? ldpInterfaceDTO.getMulticastHelloDisable() : null);
        ocnosLdpInterfaceConfigDTO.setMaximumPduLength(ldpInterfaceDTO.getMaximumPduLength() != null ? ldpInterfaceDTO.getMaximumPduLength() : null);
        ocnosLdpInterfaceConfigDTO.setLdpIgpSyncDelayInterval(ldpInterfaceDTO.getLdpIgpSyncDelayInterval() != null ? ldpInterfaceDTO.getLdpIgpSyncDelayInterval() : null);
        return ocnosLdpInterfaceConfigDTO;
    }
}
