package com.gsnms.server.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import com.gsnms.server.dto.LdpTargetPeerRequestDTO;
import com.gsnms.server.dto.LdpTargetedPeerDTO;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

import java.util.Optional;

@Document(collection = "ocnos_ldp_targeted_peers")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class OcnosLdpTargetedPeerEntity {

    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String deviceId;

    private String targetAddress;

    private String helloInterval;

    private String holdTime;

    public static OcnosLdpTargetedPeerEntity getOcnosLdpTargetedPeerObj(Optional<OcnosLdpTargetedPeerEntity> ocnosLdpTargetedPeerEntityOptional, LdpTargetPeerRequestDTO ldpTargetedPeerDTO, String deviceId) {
        OcnosLdpTargetedPeerEntity ocnosLdpTargetedPeerEntity = new OcnosLdpTargetedPeerEntity();
        if (ocnosLdpTargetedPeerEntityOptional.isPresent()) {
            ocnosLdpTargetedPeerEntity = ocnosLdpTargetedPeerEntityOptional.get();
        }
        ocnosLdpTargetedPeerEntity.setDeviceId(deviceId);
        ocnosLdpTargetedPeerEntity.setTargetAddress(ldpTargetedPeerDTO.getTargetAddress());
        ocnosLdpTargetedPeerEntity.setHelloInterval(ldpTargetedPeerDTO.getHelloInterval());
        ocnosLdpTargetedPeerEntity.setHoldTime(ldpTargetedPeerDTO.getHoldTime());

        return ocnosLdpTargetedPeerEntity;
    }
}
