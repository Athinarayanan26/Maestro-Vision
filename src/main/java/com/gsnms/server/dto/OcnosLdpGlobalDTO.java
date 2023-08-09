package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OcnosLdpGlobalDTO {

    private String ldpInstance;

    private String routerIdentifier;

    private Boolean pseudowireStatusTlv;

    private Boolean entropyLabelCapabilityEnable;

    private String multicastHelloDisable;

    private String advertiseLabelForDefaultRoute;

    private Boolean importBgpRoutes;

    private Boolean ldpOptimization;

    private Boolean explicitNull;

    private String globalMerge;

    private Boolean propagateRelease;

    private String fastReroute;

    private String autoTargetedSession;

    public static OcnosLdpGlobalDTO getLdpGlobalDTOObj(LdpInstanceDTO ldpInstanceDTO) {
        OcnosLdpGlobalDTO ocnosLdpGlobalDTO = new OcnosLdpGlobalDTO();
        ocnosLdpGlobalDTO.setLdpInstance(ldpInstanceDTO.getLdpInstance());
        ocnosLdpGlobalDTO.setRouterIdentifier(ldpInstanceDTO.getRouterIdentifier());
        ocnosLdpGlobalDTO.setPseudowireStatusTlv(ldpInstanceDTO.getPseudowireStatusTlv());
        ocnosLdpGlobalDTO.setEntropyLabelCapabilityEnable(ldpInstanceDTO.getEntropyLabelCapabilityEnable());
        ocnosLdpGlobalDTO.setMulticastHelloDisable(ldpInstanceDTO.getMulticastHelloDisable());
        ocnosLdpGlobalDTO.setAdvertiseLabelForDefaultRoute(ldpInstanceDTO.getAdvertiseLabelForDefaultRoute());
        ocnosLdpGlobalDTO.setImportBgpRoutes(ldpInstanceDTO.getImportBgpRoutes());
        ocnosLdpGlobalDTO.setLdpOptimization(ldpInstanceDTO.getLdpOptimization());
        ocnosLdpGlobalDTO.setExplicitNull(ldpInstanceDTO.getExplicitNull());
        ocnosLdpGlobalDTO.setGlobalMerge(ldpInstanceDTO.getGlobalMerge());
        ocnosLdpGlobalDTO.setPropagateRelease(ldpInstanceDTO.getPropagateRelease());
        ocnosLdpGlobalDTO.setFastReroute(ldpInstanceDTO.getFastReroute());
        ocnosLdpGlobalDTO.setAutoTargetedSession(ldpInstanceDTO.getAutoTargetedSession());
        return ocnosLdpGlobalDTO;
    }
}
