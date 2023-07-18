package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OcnosLdpL2VPNDTO {

    private String deviceId;

    private String instanceName;

    private String instanceType; // vpls, vpws

    private String vplsDescription;

    private String vplsIdentifier;

    private List<String> peerAddressList;

    private List<String> interfaceList;

    private String peerType; // ldp, bgp, static(manual)

    private String serviceTemplateName;

    private String pseudowireName;

    private String pseudowireLinkMode;
}
