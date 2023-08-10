package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OcnosLdpResponseDTO {

    private Object ocnosLdpInterface;

    private Object ocnosLdpInstance;

    private Object ocnosLdpPeers;

    private Object ocnosLdpTransportAddressConfig;

    private Object ocnosLdpTargetedPeers;

}
