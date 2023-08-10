package com.gsnms.server.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OcnosLdpLoopDetectionPolicyDTO {

    private Boolean loopDetectionEnable;

    private String pathVectorLimit;

    private String hopCountLimit;

    public static OcnosLdpLoopDetectionPolicyDTO getLoopDetectionPolicyDTOObj(LdpInstanceDTO ldpInstanceDTO) {
        OcnosLdpLoopDetectionPolicyDTO ocnosLdpLoopDetectionPolicyDTO = new OcnosLdpLoopDetectionPolicyDTO();
        ocnosLdpLoopDetectionPolicyDTO.setLoopDetectionEnable(ldpInstanceDTO.getLoopDetectionEnable());
        ocnosLdpLoopDetectionPolicyDTO.setPathVectorLimit(ldpInstanceDTO.getPathVectorLimit());
        ocnosLdpLoopDetectionPolicyDTO.setHopCountLimit(ldpInstanceDTO.getHopCountLimit());
        return ocnosLdpLoopDetectionPolicyDTO;
    }
}
