package com.gsnms.server.dto;

import com.gsnms.server.entity.OcnosLdpTransportAddressEntity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OcnosLdpTransportAddressConfigDTO {

    private String labelSpaceIdentifier;

    private String transportAddressIpv4;

    private String transportAddressIpv6;

    public OcnosLdpTransportAddressConfigDTO(OcnosLdpTransportAddressEntity ocnosLdpTransportAddressEntity) {
        this.labelSpaceIdentifier = ocnosLdpTransportAddressEntity.getLabelSpaceIdentifier();
        this.transportAddressIpv4 = ocnosLdpTransportAddressEntity.getTransportAddressIpv4();
        this.transportAddressIpv6 = ocnosLdpTransportAddressEntity.getTransportAddressIpv6();
    }
}
