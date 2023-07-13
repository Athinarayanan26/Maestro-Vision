package com.gsnms.server.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import com.gsnms.server.dto.LdpPeersDTO;
import com.gsnms.server.dto.OcnosLdpPeerDTO;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

import java.util.List;
import java.util.Optional;

@Document(collection = "ocnos_ldp_peers")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class OcnosLdpPeersEntity {

    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String deviceId;

    private List<OcnosLdpPeerDTO> peer;

    public static OcnosLdpPeersEntity getOcnosLdpPeersEntityObj(Optional<OcnosLdpPeersEntity> ocnosLdpPeersEntityOptional, LdpPeersDTO ldpPeersDTO) {
        OcnosLdpPeersEntity ocnosLdpPeersEntity = new OcnosLdpPeersEntity();
        if (ocnosLdpPeersEntityOptional.isPresent()) {
            ocnosLdpPeersEntity = ocnosLdpPeersEntityOptional.get();
        }
        ocnosLdpPeersEntity.setDeviceId(ldpPeersDTO.getDeviceId());
        ocnosLdpPeersEntity.setPeer(OcnosLdpPeerDTO.getldpPeersDTOList(ldpPeersDTO));
        return ocnosLdpPeersEntity;
    }
}
