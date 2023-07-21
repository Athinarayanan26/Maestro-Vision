package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class LdpPeerRequestDTO {

    private String peerAddress;

    private String adjacencyPrefix;

    private String isTargetedPeer;

    private String name;
}
