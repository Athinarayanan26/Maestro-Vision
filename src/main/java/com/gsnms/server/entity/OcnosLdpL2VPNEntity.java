package com.gsnms.server.entity;

import com.arangodb.springframework.annotation.ArangoId;
import com.arangodb.springframework.annotation.Document;
import com.gsnms.server.dto.OcnosLdpL2VPNConfigDTO;
import com.gsnms.server.dto.OcnosLdpL2VPNDTO;
import com.gsnms.server.dto.OcnosLdpL2VPNVirtualCircuitList;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

import java.util.List;
import java.util.Optional;

@Document(collection = "ocnos_ldp_l2vpn")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class OcnosLdpL2VPNEntity {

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

    private List<String> interfaceList;

    private String peerType; // ldp, bgp, static(manual)

    private String serviceTemplateName;

    private String pseudowireName;

    private String pseudowireLinkMode;

    public static OcnosLdpL2VPNEntity getOcnosLdpL2VPNEntityObj(Optional<OcnosLdpL2VPNEntity> ocnosLdpL2VPNEntityOptional, OcnosLdpL2VPNDTO ldpL2VPNDTO) {
        OcnosLdpL2VPNEntity ocnosLdpL2VPNEntity = new OcnosLdpL2VPNEntity();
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
        ocnosLdpL2VPNEntity.setServiceTemplateName(ldpL2VPNDTO.getServiceTemplateName());
        ocnosLdpL2VPNEntity.setPseudowireName(ldpL2VPNDTO.getPseudowireName());
        ocnosLdpL2VPNEntity.setPseudowireLinkMode(ldpL2VPNDTO.getPseudowireLinkMode());
        return ocnosLdpL2VPNEntity;
    }
}
