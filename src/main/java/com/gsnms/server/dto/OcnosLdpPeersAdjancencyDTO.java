package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OcnosLdpPeersAdjancencyDTO {

    private String adjacencyPrefix;

    private String isTargetedPeer;

    private String name;

    public static OcnosLdpPeersAdjancencyDTO getOcnosLdpPeersAdjancencyDTOObj(LdpPeerRequestDTO ldpPeerRequestDTO) {
        OcnosLdpPeersAdjancencyDTO ocnosLdpPeersAdjancencyDTO = new OcnosLdpPeersAdjancencyDTO();
        ocnosLdpPeersAdjancencyDTO.setAdjacencyPrefix(ldpPeerRequestDTO.getAdjacencyPrefix() != null ? ldpPeerRequestDTO.getAdjacencyPrefix() : null);
        ocnosLdpPeersAdjancencyDTO.setIsTargetedPeer(ldpPeerRequestDTO.getIsTargetedPeer() != null ? ldpPeerRequestDTO.getIsTargetedPeer() : null);
        ocnosLdpPeersAdjancencyDTO.setName(ldpPeerRequestDTO.getName() != null ? ldpPeerRequestDTO.getName() : null);
        return ocnosLdpPeersAdjancencyDTO;
    }
}
