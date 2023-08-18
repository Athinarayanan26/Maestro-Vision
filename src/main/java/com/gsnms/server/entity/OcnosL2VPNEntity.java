package com.gsnms.server.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import com.gsnms.server.dto.L2VPNInterfaceListDTO;
import com.gsnms.server.dto.OcnosL2VPNDTO;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

import java.util.List;
import java.util.Optional;

@Document(collection = "ocnos_l2vpn")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class OcnosL2VPNEntity {

    @Id
    private String id;

    @ArangoId
    private String arangoId;

    private String deviceId;

    private String vpnId;

    private String instanceName;

    private String instanceType; // vpls, vpws

    private String vplsDescription;

    private List<String> peerAddressList;

    private List<L2VPNInterfaceListDTO> interfaceList;

    private String peerType; // ldp, bgp, static(manual)

    private String pseudowireLinkMode;

    public static OcnosL2VPNEntity getOcnosLdpL2VPNEntityObj(Optional<OcnosL2VPNEntity> ocnosLdpL2VPNEntityOptional, OcnosL2VPNDTO ldpL2VPNDTO) {
        OcnosL2VPNEntity ocnosLdpL2VPNEntity = new OcnosL2VPNEntity();
        if (ocnosLdpL2VPNEntityOptional.isPresent()) {
            ocnosLdpL2VPNEntity = ocnosLdpL2VPNEntityOptional.get();
        }
        ocnosLdpL2VPNEntity.setDeviceId(ldpL2VPNDTO.getDeviceId());
        ocnosLdpL2VPNEntity.setInstanceName(ldpL2VPNDTO.getInstanceName());
        ocnosLdpL2VPNEntity.setInstanceType(ldpL2VPNDTO.getInstanceType());
        ocnosLdpL2VPNEntity.setVplsDescription(ldpL2VPNDTO.getVplsDescription());
        ocnosLdpL2VPNEntity.setPeerAddressList(ldpL2VPNDTO.getPeerAddressList());
        ocnosLdpL2VPNEntity.setInterfaceList(ldpL2VPNDTO.getInterfaceList());
        ocnosLdpL2VPNEntity.setPeerType(ldpL2VPNDTO.getPeerType());
        ocnosLdpL2VPNEntity.setPseudowireLinkMode(ldpL2VPNDTO.getPseudowireLinkMode());
        return ocnosLdpL2VPNEntity;
    }
}
