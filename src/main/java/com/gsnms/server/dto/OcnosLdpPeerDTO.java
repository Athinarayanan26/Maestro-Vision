package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OcnosLdpPeerDTO {

    private String peerAddress;

    private OcnosLdpPeersAdjancencyDTO adjacencyList;

    public static List<OcnosLdpPeerDTO> getldpPeersDTOList(LdpPeersDTO ldpPeersDTO) {
        List<LdpPeerRequestDTO> ldpPeerRequestDTOList = ldpPeersDTO.getPeerList();
        List<OcnosLdpPeerDTO> ocnosLdpPeerDTOList = null;
        for (LdpPeerRequestDTO ldpPeerRequestDTO : ldpPeerRequestDTOList) {
            OcnosLdpPeerDTO ocnosLdpPeerDTO = new OcnosLdpPeerDTO();
            ocnosLdpPeerDTO.setPeerAddress(ldpPeerRequestDTO.getPeerAddress());
            ocnosLdpPeerDTO.setAdjacencyList(OcnosLdpPeersAdjancencyDTO.getOcnosLdpPeersAdjancencyDTOObj(ldpPeerRequestDTO));
            ocnosLdpPeerDTOList.add(ocnosLdpPeerDTO);
        }
        return ocnosLdpPeerDTOList;
    }
}
