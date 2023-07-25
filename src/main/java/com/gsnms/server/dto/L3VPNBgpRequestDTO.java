package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class L3VPNBgpRequestDTO {

    private String deviceId;

    private String bgpAs;

    private String afi;

    private String safi;

    private String peerAddress;

    private String peerAs;
}
