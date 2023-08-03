package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import com.gsnms.server.entity.OcnosLdpPeersEntity;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class LdpPeerRequestDTO {

    private String peerAddress;

    private String adjacencyPrefix;

    private String isTargetedPeer;

    private String name;

    public LdpPeerRequestDTO(OcnosLdpPeersEntity ocnosLdpPeersEntity) {
        this.peerAddress = ocnosLdpPeersEntity.getPeerAddress();
        this.adjacencyPrefix = ocnosLdpPeersEntity.getAdjacencyList().getAdjacencyPrefix();
        this.isTargetedPeer = ocnosLdpPeersEntity.getAdjacencyList().getIsTargetedPeer();
        this.name = ocnosLdpPeersEntity.getAdjacencyList().getName();

    }
}
