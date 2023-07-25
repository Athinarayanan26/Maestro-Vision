package com.gsnms.server.entity;

import com.arangodb.springframework.annotation.Document;
import com.gsnms.server.dto.L3VPNBgpRequestDTO;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Optional;

@Document(collection = "ocnos_l3vpn_bgp")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class OcnosL3VPNBgpEntity {

    private String deviceId;

    private String bgpAs;

    private String afi;

    private String safi;

    private String peerAddress;

    private String peerAs;

    public static OcnosL3VPNBgpEntity getOcnosL3VPNBgpObj(Optional<OcnosL3VPNBgpEntity> optionalOcnosL3VPNBgpEntity, L3VPNBgpRequestDTO l3VPNBgpRequestDTO) {
        OcnosL3VPNBgpEntity ocnosL3VPNBgpEntity = new OcnosL3VPNBgpEntity();
        if (optionalOcnosL3VPNBgpEntity.isPresent()) {
            ocnosL3VPNBgpEntity = optionalOcnosL3VPNBgpEntity.get();
        }
        ocnosL3VPNBgpEntity.setDeviceId(l3VPNBgpRequestDTO.getDeviceId());
        ocnosL3VPNBgpEntity.setBgpAs(l3VPNBgpRequestDTO.getBgpAs());
        ocnosL3VPNBgpEntity.setAfi(l3VPNBgpRequestDTO.getAfi());
        ocnosL3VPNBgpEntity.setSafi(l3VPNBgpRequestDTO.getSafi());
        ocnosL3VPNBgpEntity.setPeerAddress(l3VPNBgpRequestDTO.getPeerAddress());
        ocnosL3VPNBgpEntity.setPeerAs(l3VPNBgpRequestDTO.getPeerAs());
        return ocnosL3VPNBgpEntity;
    }
}
