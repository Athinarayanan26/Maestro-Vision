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
        ocnosLdpPeersAdjancencyDTO.setAdjacencyPrefix(ldpPeerRequestDTO.getAdjacencyPrefix());
        ocnosLdpPeersAdjancencyDTO.setIsTargetedPeer(ldpPeerRequestDTO.getIsTargetedPeer());
        ocnosLdpPeersAdjancencyDTO.setName(ldpPeerRequestDTO.getName());
        return ocnosLdpPeersAdjancencyDTO;
    }
}
