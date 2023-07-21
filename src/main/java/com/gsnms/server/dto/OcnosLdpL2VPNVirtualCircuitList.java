package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OcnosLdpL2VPNVirtualCircuitList {

    private String neighborAddress;

    private String virtualCircuitIdentifier;

    private String virtualCircuitState;

    private String localPseudowireStatus;

    private String remotePseudowireStatus;

    private String virtualCircuitLabelSent;

    private String virtualCircuitLabelReceived;

}
