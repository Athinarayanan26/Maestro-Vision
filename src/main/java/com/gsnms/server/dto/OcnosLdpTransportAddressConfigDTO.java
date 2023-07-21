package com.gsnms.server.dto;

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
}
