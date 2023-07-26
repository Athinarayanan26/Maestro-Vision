package com.gsnms.server.dto;

import com.gsnms.server.entity.OcnosLdpPeersEntity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class LdpPeersDTO {

    private String deviceId;

     private List<LdpPeerRequestDTO> peerList;

    public LdpPeersDTO(OcnosLdpPeersEntity ocnosLdpPeersEntity) {
        List<LdpPeerRequestDTO> peerRequestDTOList = new ArrayList<>();
        peerRequestDTOList.add(new LdpPeerRequestDTO(ocnosLdpPeersEntity));
        this.deviceId = ocnosLdpPeersEntity.getDeviceId();
        this.peerList = peerRequestDTOList;
    }

}
